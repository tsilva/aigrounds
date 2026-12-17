import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

function walkthrough() {
  const html = readFileSync(new URL("../public/experimental/transformer-forward-pass.html", import.meta.url), "utf8");
  const script = html.split("<script>").at(-1).split("</script>")[0];
  const elements = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => [id, { style: {} }]));
  const origin = "https://example.test";
  let finished;
  for (const element of Object.values(elements)) {
    element.addEventListener = (name, handler) => {
      assert.equal(name, "click");
      element.click = handler;
    };
    element.setAttribute = (name, value) => { element[name] = value; };
    element.querySelector = selector => {
      assert.equal(selector, 'button[aria-pressed="true"]');
      assert.match(element.innerHTML, /<button [^>]+aria-pressed="true"/);
      return element;
    };
    element.focus = () => { element.focused = true; };
  }
  runInNewContext(script, {
    document: { getElementById: id => elements[id], documentElement: { scrollTop: 0 } },
    window: {}, location: { origin },
    parent: { postMessage(message, target) {
      assert.equal(target, origin);
      assert.equal(message.type, "transformer-lesson-progress");
      finished = message.finished;
    } },
  });
  const cards = [elements.sample0, elements.sample1, elements.sample2];
  const select = (n, token) => cards[n].click({
    target: { closest(selector) {
      assert.equal(selector, "[data-token]");
      return token === undefined ? null : { dataset: { token: String(token) } };
    } },
  });
  return { elements, cards, html, script, select, isFinished: () => finished };
}

test("Next walks through one prediction, then unlocks the test and replay", () => {
  const { elements, cards, html, script, isFinished } = walkthrough();
  const control = /<(?:button|input|select|details|a)\b/g;
  assert.equal(html.split("<body")[1].split("<script>")[0].match(control).length, 2);
  const first = elements.title.textContent;
  const total = Number(elements.count.textContent.split(" of ")[1]);
  const titles = [];
  const normalized = [];
  const queries = [];
  const keys = [];
  const values = [];
  const boards = [];
  for (let step = 1; step <= total; step++) {
    assert.equal(elements.count.textContent, "Step " + step + " of " + total);
    const finished = isFinished();
    assert.equal(finished, step === total);
    assert.match(elements.next.innerHTML, finished ? /^Start again/ : /^Next/);
    const board = elements.ops.innerHTML;
    boards[step] = board;
    assert.doesNotMatch(board, /Connections|focusedNet|Tensor operation|Full batch|opValue/);
    const rendered = [board, ...cards.map(card => card.innerHTML), elements.netGraph.innerHTML].join("");
    assert.doesNotMatch(board + elements.netGraph.innerHTML, control);
    assert.equal(cards[0].innerHTML.match(/<button /g).length, 7);
    assert.equal(cards[0].innerHTML.match(/aria-pressed="true"/g).length, 1);
    assert.doesNotMatch(rendered, /NaN|undefined|Infinity/);
    assert.match(rendered, /aria-current="step"/);
    if (step === 2) {
      assert.match(elements.text.innerHTML, /characters.*subwords.*whole words/);
      assert.match(board, /Tokens <span class="gridShape">3 × 7.*lookupArrow.*<h3>Dictionary<\/h3><dl>.*lookupArrow.*Token IDs <span class="gridShape">3 × 7/);
      const entries = [...board.matchAll(/class="entry match"><dt>([^<]+)<\/dt><dd>(\d+)<\/dd>/g)];
      assert.deepEqual(entries.map(row => row.slice(1)), [["to", "9"]]);
      const cells = [...board.matchAll(/class="sq lit"[^>]*>([^<]+)/g)];
      assert.deepEqual(cells.map(cell => cell[1]), ["to", "9"]);
      const ids = [...board.matchAll(/title="Token IDs · row 1, column \d+ · (\d+)"/g)];
      assert.deepEqual(ids.map(cell => Number(cell[1])), [17, 8, 22, 9, 14, 26, 0]);
      assert.doesNotMatch(board, /Connections|focusedNet|Tensor operation|Full batch/);
      assert.doesNotMatch(board.replace(/<[^>]*>/g, ""), /before lookup|Batch size|entries|All three highlighted words/);
      assert.doesNotMatch(board, /class="opValue"/);
    } else if (step === 3) {
      const grids = [...board.matchAll(/<section class="slice (\w+)">(.*?)<\/section>/g)];
      assert.deepEqual(grids.map(g => g[1]), ["raw", "input", "targets"]);
      assert.match(grids[0][2], /Token IDs .*3 × 7/);
      assert.match(grids[1][2], /Inputs .*3 × 6/);
      assert.match(grids[2][2], /Targets .*3 × 6/);
      const [source, inputs, targets] = grids.map(g =>
        [...g[2].matchAll(/<span>([^<]+)<\/span><b>(\d+)<\/b>/g)].map(cell => cell.slice(1))
      );
      assert.deepEqual([source.length, inputs.length, targets.length], [21, 18, 18]);
      for (let row = 0; row < 3; row++) {
        const words = source.slice(7 * row, 7 * row + 7);
        assert.deepEqual(inputs.slice(6 * row, 6 * row + 6), words.slice(0, -1));
        assert.deepEqual(targets.slice(6 * row, 6 * row + 6), words.slice(1));
      }
      assert.deepEqual([inputs[3], targets[3]], [["to", "9"], ["purr", "14"]]);
    } else if (step === 4) {
      assert.match(board, /Input IDs .*3 × 6.*Embedding matrix .*28 × 8.*Embeddings .*3 × 6 × 8/);
      const { vocab, frames } = JSON.parse(script.match(/^const data=(.*)$/m)[1]);
      const weights = frames[0].params["E.weight"];
      const source = [...board.matchAll(/<span>([^<]+)<\/span><b>(\d+)<\/b>/g)].slice(0, 18);
      assert.equal(source.length, 18);
      const vectorRows = [...board.matchAll(/class="vec[^"]*" role="img" aria-label="([^"]+)" data-id="(\d+)"/g)];
      assert.equal(vectorRows.length, 28 + 18);
      assert.equal(board.match(/class="sheet"/g).length, 3);
      assert.equal(board.match(/class="vec chosen"/g).length, 4);
      for (const [j, [, caption, id]] of vectorRows.entries()) {
        const numeric = Number(id);
        const values = weights[numeric].map(v => v.toFixed(2)).join(", ");
        if (j < 28) {
          assert.equal(numeric, j);
          assert.equal(caption, "Matrix row " + j + ", " + values);
        } else {
          const [, word, inputId] = source[j - 28];
          assert.equal(id, inputId);
          assert.equal(word, vocab[numeric]);
          assert.equal(caption, word + ", ID " + id + ", " + values);
        }
      }
      assert.match(board, /“to” → row 9/);
    } else if (step === 5) {
      assert.match(board, /Token embeddings .*3 × 6 × 8.*Shared positions .*6 × 8.*Block input .*3 × 6 × 8/);
      assert.match(elements.text.innerHTML, /broadcasting/);
      const { vocab, frames } = JSON.parse(script.match(/^const data=(.*)$/m)[1]);
      const { "P.weight": positions, "E.weight": tokens } = frames[0].params;
      const sentences = [...board.matchAll(/<section class="sumGroup"[^>]*>(.*?)<\/section>/g)];
      assert.equal(sentences.length, 3);
      assert.equal(board.match(/class="positionTable broadcastCopy"/g).length, 2);
      assert.equal(board.match(/class="sampleFeature"/g).length, 9);
      for (const [, group] of sentences) {
        const rows = [...group.matchAll(/aria-label="Position (\d+), ([^"]+)"/g)];
        assert.equal(rows.length, 18);
        for (let i = 0; i < 6; i++) {
          const word = rows[i][2].split(", ")[0];
          const token = tokens[vocab.indexOf(word)];
          const sum = token.map((v, j) => v + positions[i][j]);
          for (const [k, vector] of [token, positions[i], sum].entries()) {
            const row = rows[k * 6 + i];
            assert.equal(Number(row[1]), i + 1);
            const prefix = k === 1 ? "" : word + ", ";
            assert.equal(row[2], prefix + vector.map(v => v.toFixed(4)).join(", "));
          }
        }
      }
    } else if (step === 6) {
      assert.match(board, /Block input .*3 × 6 × 8.*“to”.*LayerNorm output .*3 × 6 × 8/);
      assert.equal(board.match(/class="vec chosen"/g).length, 2);
      const { vocab, frames } = JSON.parse(script.match(/^const data=(.*)$/m)[1]);
      const { "P.weight": positions, "E.weight": tokens, "n1.weight": scale, "n1.bias": bias } = frames[0].params;
      const rows = [...board.matchAll(/class="vec( chosen)?" role="img" aria-label="([^"]+)"/g)];
      assert.equal(rows.length, 36);
      const sum = values => values.reduce((a, b) => a + b, 0);
      for (let i = 0; i < 18; i++) {
        const word = rows[i][2].split(", ")[0];
        const x = tokens[vocab.indexOf(word)].map((v, j) => v + positions[i % 6][j]);
        const mean = sum(x) / 8;
        const centered = x.map(v => v - mean);
        const squares = centered.map(v => v * v);
        const variance = sum(squares) / 8;
        const unit = centered.map(v => v / Math.sqrt(variance + 1e-5));
        const output = unit.map((v, j) => v * scale[j] + bias[j]);
        normalized.push({ word, output });
        for (const [k, vector] of [x, output].entries()) {
          const [, chosen, label] = rows[i + k * 18];
          assert.equal(Boolean(chosen), i === 3);
          assert.equal(label, word + ", " + vector.map(v => v.toFixed(4)).join(", ") +
            ", input mean " + mean.toFixed(4) + ", variance " + variance.toFixed(4));
        }
        if (i === 3) {
          assert.equal(word, "to");
          const strips = [...board.matchAll(/class="normStrip">(.*?)<\/div>/g)];
          assert.equal(strips.length, 5);
          for (const [k, vector] of [x, centered, squares, unit, output].entries()) {
            const values = [...strips[k][1].matchAll(/<b>(.*?)<\/b>/g)].map(cell => cell[1]);
            assert.deepEqual(values, vector.map(v => v.toFixed(3)));
          }
          const text = board.replace(/<[^>]+>/g, "");
          assert.ok(text.includes("Mean = sum ÷ 8 ≈ " + sum(x).toFixed(3) + " ÷ 8 ≈ " + mean.toFixed(3)));
          assert.ok(text.includes("Variance = sum of squares ÷ 8 ≈ " + sum(squares).toFixed(3) + " ÷ 8 ≈ " + variance.toFixed(3)));
        }
      }
    } else if (step >= 7 && step <= 9) {
      const [weights, outputs, offset, focus, rowIndex] = {
        7: ["Query weights", "Queries by head", 0, "to", 3],
        8: ["Key weights", "Keys by head", 8, "to", 3],
        9: ["Value weights", "Values by head", 16, "to", 3],
      }[step];
      assert.match(board, new RegExp(
        `LayerNorm output .*3 × 6 × 8.*${weights} .*8 × 8.*${outputs} .*3 × 2 × 6 × 4`,
      ));
      assert.equal(elements.netGraph.innerHTML.match(/aria-current="step"/g).length, 2);
      assert.doesNotMatch(elements.netGraph.innerHTML, /active other/);
      const chosen = [...board.matchAll(/class="vec chosen"><span class="vecKey">(.*?)<\/span>/g)];
      assert.deepEqual(chosen.map(match => match[1]), [focus, focus]);
      const { frames } = JSON.parse(script.match(/^const data=(.*)$/m)[1]);
      // Stored Q, K, V rows become columns in the walkthrough.
      const qkv = frames[0].params["qkv.weight"];
      const columns = qkv.slice(offset, offset + 8);
      const weightRows = [...board.matchAll(/aria-label="Weight row (\d+), ([^"]+)"/g)];
      const inputs = [...board.matchAll(/aria-label="(\w+), ([-\d., ]+)"/g)];
      const heads = [...board.matchAll(/aria-label="(\w+), head (\d), ([^"]+)"/g)];
      const format = values => values.map(v => v.toFixed(4)).join(", ");
      assert.equal(weightRows.length, 8);
      assert.equal(inputs.length, 18);
      assert.equal(heads.length, 36);
      for (const [j, [, row, values]] of weightRows.entries()) {
        assert.equal(Number(row), j + 1);
        assert.equal(values, format(columns.map(column => column[j])));
      }
      for (const [i, { word, output }] of normalized.entries()) {
        assert.deepEqual(inputs[i].slice(1), [word, format(output)]);
        const products = columns.map(column => output.map((v, j) => v * column[j]));
        const projection = products.map(terms => terms.reduce((a, b) => a + b, 0));
        if (step === 7) queries.push(projection);
        if (step === 8) keys.push(projection);
        if (step === 9) values.push(projection);
        for (const h of [0, 1]) {
          assert.deepEqual(heads[2 * i + h].slice(1), [
            word, String(h + 1), format(projection.slice(4 * h, 4 * h + 4)),
          ]);
        }
        if (i === rowIndex) {
          assert.equal(word, focus);
          const strips = [...board.matchAll(/class="query(?:Strip|Answer)">(.*?)<\/div>/g)];
          const vectors = [output, columns[0], products[0], projection.slice(0, 4), projection.slice(4)];
          assert.equal(strips.length, vectors.length);
          for (const [k, vector] of vectors.entries()) {
            const values = [...strips[k][1].matchAll(/<b[^>]*>(.*?)<\/b>/g)].map(cell => cell[1]);
            assert.deepEqual(values, vector.map(v => v.toFixed(v !== 0 && Math.abs(v) < 0.0005 ? 4 : 3)));
          }
          assert.ok(board.replace(/<[^>]+>/g, "").includes("Sum of products ≈ " + projection[0].toFixed(3)));
        }
      }
    } else if (step === 10) {
      assert.doesNotMatch(board, /Connections|focusedNet|Tensor operation|Full batch|opValue|−∞/);
      assert.match(board, /Queries .*6 × 4.*Keysᵀ .*4 × 6.*Scores .*6 × 6/);
      assert.equal(elements.netGraph.innerHTML.match(/aria-current="step"/g).length, 2);
      assert.doesNotMatch(elements.netGraph.innerHTML, /active other/);
      const lanes = [...board.matchAll(/<section class="scoreLane".*?>(.*?)<\/section>/g)];
      const examples = [...board.matchAll(/<section class="scoreMath">(.*?)<\/section>/g)];
      assert.equal(lanes.length, 2);
      assert.equal(examples.length, 2);
      for (const [h, [, lane]] of lanes.entries()) {
        const head = rows => rows.slice(0, 6).map(row => row.slice(h * 4, h * 4 + 4));
        const q = head(queries);
        const k = head(keys);
        const transposed = k[0].map((_, j) => k.map(row => row[j]));
        const multiply = (a, b) => a.map((v, j) => v * b[j]);
        const sum = values => values.reduce((a, b) => a + b, 0);
        const scores = q.map(row => k.map(key => sum(multiply(row, key)) / Math.sqrt(4)));
        const rows = [...lane.matchAll(/class="scoreRow" role="img" aria-label="([^"]+)">(.*?)<\/div>/g)];
        assert.equal(rows.length, 16);
        assert.match(lane, /÷ √4 =/);
        for (const [r, vector] of [...q, ...transposed, ...scores].entries()) {
          const label = r < 6 ? normalized[r].word : r < 10 ? "Feature " + (r - 5) : normalized[r - 10].word;
          assert.equal(rows[r][1], label + ", " + vector.map(v => v.toFixed(4)).join(", "));
          const selected = [...rows[r][2].matchAll(/<i([^>]*)>/g)].flatMap((cell, j) =>
            cell[1].includes("picked") ? [j] : []);
          assert.deepEqual(selected, r === 3 ? [0, 1, 2, 3] : (r >= 6 && r < 10) || r === 13 ? [1] : []);
        }
        const products = multiply(q[3], k[1]);
        const example = examples[h][1];
        const strips = [...example.matchAll(/class="queryStrip">(.*?)<\/div>/g)];
        assert.equal(strips.length, 3);
        for (const [j, vector] of [q[3], k[1], products].entries()) {
          const cells = [...strips[j][1].matchAll(/<b>(.*?)<\/b>/g)].map(cell => cell[1]);
          assert.deepEqual(cells, vector.map(v => v.toFixed(3)));
        }
        const score = scores[3][1].toFixed(3);
        assert.ok(rows[13][2].includes(">" + score + "</i>"));
        assert.ok(example.replace(/<[^>]+>/g, "").includes("Sum ÷ √4 ≈ " + sum(products).toFixed(4) + " ÷ 2 ≈ " + score));
      }
    }
    if (finished) assert.match(board, /purr.*69.9%.*Token loss 0.3583.*Batch loss 0.3989/);
    titles.push(elements.title.textContent);
    elements.next.click();
  }
  assert.equal(total, 29);
  assert.equal(new Set(titles).size, total);
  const { vocab, frames } = JSON.parse(script.match(/^const data=(.*)$/m)[1]);
  verifyRemainingSteps(boards, frames[0].params, vocab, normalized, queries, keys, values);
  assert.match(titles.join(" "), /tokens.*embedding.*query.*key.*value.*attention.*shortcut.*neuron.*ReLU.*shortcut.*score.*cross-entropy.*18 token losses/i);
  assert.equal(elements.title.textContent, first);
  assert.equal(isFinished(), false);
});

test("Each sentence stays in sync when switching, stepping back and replaying", () => {
  const { elements, cards, select, isFinished } = walkthrough();
  const examples = [
    ["cat", "purr", 14, "purr", "0.3583"],
    ["dog", "bark", 12, "bark", "0.3592"],
    ["bird", "fly", 19, "sing", "1.6150"],
  ];
  const current = () => [elements.title.textContent, elements.text.innerHTML, elements.ops.innerHTML,
    elements.netGraph.innerHTML, elements.nextTopic.textContent, elements.progress.style.width,
    ...cards.map(card => card.innerHTML)];
  const bird = [];
  for (let step = 1; step <= 29; step++) {
    for (const [n, [animal, target, targetId, prediction, loss]] of examples.entries()) {
      select(n);
      assert.equal(elements.count.textContent, "Step " + step + " of 29");
      assert.equal(elements.previous.hidden, step === 1);
      assert.equal(isFinished(), step === 29);
      cards.forEach((card, j) => assert.equal(card["data-selected"], String(j === n)));
      const board = elements.ops.innerHTML;
      const text = board.replace(/<[^>]*>/g, "");
      assert.doesNotMatch(current().join(" "), /undefined|NaN|Infinity/);
      if (step === 1) assert.ok(text.includes("The " + animal + " likes to ?"));
      if (step === 2) assert.ok(board.includes('class="entry match"><dt>to</dt><dd>9'));
      if (step === 3) assert.ok(elements.text.innerHTML.includes("“" + target + "” (" + targetId + ")"));
      if ([6, 8, 9].includes(step)) assert.ok(elements.text.innerHTML.includes("“to”"));
      if ([10, 13, 15].includes(step)) assert.ok(elements.text.innerHTML.includes("“" + animal + "”"));
      if (step === 10) assert.ok(text.includes("Sentence " + (n + 1)));
      if (step === 11) assert.ok(text.includes(target + " &nbsp; "));
      if (step === 12 || step === 13) assert.ok(text.includes("“" + animal + "”"));
      if (step === 25) assert.ok(text.includes("“" + target + "” · ID " + targetId));
      if (step === 26) assert.ok(elements.text.innerHTML.includes("“" + prediction + "”"));
      if (step === 27) assert.ok(text.includes("to → " + target) && text.endsWith(loss));
      if (step === 29) {
        assert.ok(text.includes("The " + animal + " likes to " + prediction));
        assert.ok(text.includes("Token loss " + loss) && text.includes("Batch loss 0.3989"));
        if (n === 2) assert.ok(text.includes("Target “fly” 19.9%"));
      }
    }
    bird[step] = current();
    if (step < 29) elements.next.click();
  }
  for (let step = 28; step >= 1; step--) {
    elements.previous.click();
    assert.equal(isFinished(), false);
    assert.deepEqual(current(), bird[step]);
    assert.equal(cards[2]["data-selected"], "true");
  }
  assert.equal(elements.previous.hidden, true);
  assert.equal(elements.next.focused, true);
  for (let step = 1; step <= 29; step++) elements.next.click();
  assert.deepEqual(current(), bird[1]);
  assert.equal(isFinished(), false);
});

test("Every input position drives its own 29-step trace and next-token loss", () => {
  const { elements, cards, select, script } = walkthrough();
  const sentences = [
    "The cat likes to purr softly .",
    "The dog likes to bark loudly .",
    "The bird likes to fly high .",
  ].map(sentence => sentence.split(" "));
  const { vocab } = JSON.parse(script.match(/^const data=(.*)$/m)[1]);
  const boardText = () => elements.ops.innerHTML.replace(/<[^>]+>/g, "");
  const pressed = (n, index) => {
    assert.match(cards[n].innerHTML, new RegExp('data-token="' + index + '" aria-pressed="true"'));
    assert.equal(cards[n].innerHTML.match(/aria-pressed="true"/g).length, 1);
  };
  for (const [n, words] of sentences.entries()) {
    select(n);
    for (let i = 0; i < 6; i++) {
      const word = words[i], target = words[i + 1], id = vocab.indexOf(word);
      select(n, i);
      const prefix = words.slice(0, i + 1).join(" ");
      let targetLoss;
      for (let step = 1; step <= 29; step++) {
        const board = elements.ops.innerHTML;
        const text = boardText();
        assert.equal(elements.count.textContent, "Step " + step + " of 29");
        assert.doesNotMatch(board + elements.text.innerHTML + cards[n].innerHTML, /undefined|NaN|Infinity/);
        pressed(n, i);
        if (step === 1) assert.ok(text.includes(prefix + " ?"));
        if (step === 2) {
          assert.ok(board.includes('class="entry match"><dt>' + word + "</dt><dd>" + id));
          assert.equal(new Set([...board.matchAll(/<dt>(.*?)<\/dt>/g)].map(t => t[1])).size, 6);
        }
        if (step === 3) assert.ok(elements.text.innerHTML.includes("“" + word + "” (" + id + ") pairs with “" + target + "”"));
        if (step === 4) assert.ok(text.includes("“" + word + "” → row " + id));
        if (step === 5) assert.ok(board.includes('aria-label="Position ' + (i + 1) + ', feature 4"'));
        if ([6, 18, 24].includes(step)) assert.ok(text.includes("“" + word + "” · 8 input features"));
        if ([7, 8, 9].includes(step)) assert.ok(text.includes("“" + word + "” row"));
        if (step === 10) assert.ok(text.includes("“" + word + "” row"));
        if (step === 11) {
          assert.ok(text.includes("Head 1 · “" + word + "”"));
          assert.equal(text.includes("No future inputs to mask"), i === 5);
          assert.equal(board.match(/class="future"/g)?.length ?? 0, i === 5 ? 0 : 6);
        }
        if (step === 12) {
          const values = [...board.matchAll(/<b>([\d.]+)%<\/b>/g)].map(m => Number(m[1]));
          assert.equal(values.length, 6);
          assert.ok(Math.abs(values.reduce((a, b) => a + b) - 100) < 0.31);
          assert.ok(values.slice(i + 1).every(v => v === 0));
        }
        if ([13, 14, 15].includes(step)) assert.ok((text + elements.text.innerHTML).includes("“" + word + "”"));
        if (step >= 16 && step <= 25) {
          const highlighted = [...board.matchAll(/class="vec chosen"[^>]*><span class="vecKey">(.*?)<\/span>/g)];
          assert.ok(highlighted.length && highlighted.every(m => m[1] === word));
        }
        if (step === 25) assert.ok(text.includes("“" + target + "” · ID " + vocab.indexOf(target)));
        if (step === 26) assert.ok(text.includes(target + " ✓"));
        if (step === 27) {
          const loss = [...board.matchAll(/class="lossTile chosen"><strong>(.*?)<\/strong>.*?<b [^>]+>(.*?)<\/b>/g)];
          assert.equal(loss.length, 1);
          assert.equal(loss[0][1], word + " → " + target);
          targetLoss = loss[0][2];
          const probability = Number(text.match(/−ln\(([\d.]+)\)/)[1]);
          assert.ok(Math.abs(-Math.log(probability) - Number(targetLoss)) < 0.00006);
        }
        if (step === 29) {
          assert.ok(text.includes(prefix + " "));
          assert.ok(!text.includes("100.0% probability"));
          if (i === 0) assert.match(text, /fish.*19.991% probability · Target .*19.9/);
          assert.ok(text.includes("Token loss " + targetLoss) && text.includes("Batch loss 0.3989"));
        }
        elements.next.click();
      }
    }
  }
  select(2, 6);
  pressed(2, 6);
  assert.match(elements.text.innerHTML, /target only/);
  elements.next.click();
  assert.ok(elements.ops.innerHTML.includes('<dt>.</dt><dd>' + vocab.indexOf(".")));
  elements.next.click();
  assert.match(elements.text.innerHTML, /“high” .*pairs with “\.”/);
  elements.previous.click();
  select(1);
  pressed(1, 6);
  elements.next.click();
  assert.match(elements.text.innerHTML, /“loudly” .*pairs with “\.”/);
});

// Recompute all 18 rows from the independently checked projections above.
function verifyRemainingSteps(boards, w, vocab, rows, queries, keys, values) {
  const sum = xs => xs.reduce((a, b) => a + b, 0);
  const dot = (a, b) => sum(a.map((x, i) => x * b[i]));
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const linear = (x, layer) => w[layer + ".weight"].map((col, j) =>
    dot(x, col) + (w[layer + ".bias"]?.[j] ?? 0));
  const norm = (x, layer) => {
    const centered = x.map(v => v - sum(x) / x.length);
    const scale = Math.sqrt(dot(centered, centered) / x.length + 1e-5);
    return centered.map((v, j) => v / scale * w[layer + ".weight"][j] + w[layer + ".bias"][j]);
  };
  const softmax = xs => {
    const exp = xs.map(v => Math.exp(v - Math.max(...xs)));
    return exp.map(v => v / sum(exp));
  };
  const caption = xs => xs.map(x => Number.isFinite(x) ? x.toFixed(4) : "−∞").join(", ");
  const text = step => boards[step].replace(/<[^>]+>/g, "");
  const losses = [];
  const lanes = [...boards[11].matchAll(/<section class="maskLane".*?>(.*?)<\/section>/g)];
  assert.equal(lanes.length, 2);
  assert.equal(boards[11].match(/class="maskGrid"/g).length, 6);
  for (const [i, { word }] of rows.entries()) {
    const pos = i % 6;
    const start = i - pos;
    const headMixes = [0, 1].map(h => {
      const byHead = matrix => matrix.slice(start, start + 6).map(row => row.slice(h * 4, h * 4 + 4));
      const q = byHead(queries)[pos];
      const scores = byHead(keys).map(k => dot(q, k) / 2);
      const mask = scores.map((_, j) => j > pos ? -Infinity : 0);
      const masked = add(scores, mask);
      const weights = softmax(masked);
      const terms = byHead(values).map((v, j) => v.map(x => x * weights[j]));
      const mix = terms.reduce(add);
      if (start === 0) {
        const labels = [...lanes[h][1].matchAll(/aria-label="([^"]+)"/g)].map(m => m[1]);
        for (const vector of [scores, mask, masked]) {
          assert.ok(labels.includes(word + ", " + caption(vector)), "mask row " + word);
        }
      }
      if (i === 3) {
        const percent = x => (100 * x).toFixed(1) + "%";
        const printed = vector => vector.map(x => x === 0 ? "0" : x.toFixed(3)).join("");
        if (h === 0) {
          assert.ok(text(12).includes(weights.map(percent).join("")));
          assert.ok(text(13).includes(printed(terms[1])));
          assert.ok(text(14).includes(printed(mix)));
        }
        assert.ok(text(15).includes(percent(weights[1])));
        assert.ok(text(15).includes(printed(mix)));
      }
      return mix;
    });
    const joined = headMixes.flat();
    const update = linear(joined, "O");
    const x = add(w["E.weight"][vocab.indexOf(word)], w["P.weight"][pos]);
    const mid = add(x, update);
    const mlpInput = norm(mid, "n2");
    const pre = linear(mlpInput, "A");
    const activated = pre.map(v => Math.max(0, v));
    const change = linear(activated, "B");
    const y = add(mid, change);
    const final = norm(y, "n3");
    const logits = linear(final, "U");
    for (const [step, vectors] of [
      [16, [joined, update]], [17, [x, update, mid]], [18, [mid, mlpInput]],
      [19, [mlpInput]], [20, [mlpInput, pre]], [21, [pre, activated]],
      [22, [activated, change]], [23, [mid, change, y]], [24, [y, final]], [25, [final, logits]],
    ]) {
      for (const v of vectors) {
        assert.ok(boards[step].includes('aria-label="' + word + ", " + caption(v)), "step " + step + ", row " + i);
      }
    }
    const probs = softmax(logits);
    const target = pos === 5 ? "." : rows[i + 1].word;
    const p = probs[vocab.indexOf(target)];
    const loss = -Math.log(p);
    losses.push(loss);
    if (i === 3) {
      assert.match(boards[19], /Eight connections into neuron 1/);
      assert.equal(boards[21].match(/class="reluZero"/g).length, pre.filter(x => x <= 0).length);
      assert.ok(text(25).includes(logits[vocab.indexOf("purr")].toFixed(4)));
      assert.ok(text(26).includes((100 * p).toFixed(1) + "%"));
      assert.ok(text(27).includes("−ln(" + p.toFixed(6) + ")"));
    }
    const pair = word + " → " + target;
    assert.ok(text(27).includes(pair + (100 * p).toFixed(2) + "%" + loss.toFixed(4)));
    assert.ok(text(28).includes(pair + loss.toFixed(4)));
  }
  assert.equal(losses.length, 18);
  assert.ok(text(28).includes(sum(losses).toFixed(4) + " ÷ 18 ≈ " + (sum(losses) / 18).toFixed(4)));
}
