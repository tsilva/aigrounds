// Available before the first dev or build preparation on a fresh checkout.
declare module "@/lib/home-catalogue.generated.json" {
  const catalogue: import("./home-catalogue").PackedHomeCatalogue;
  export default catalogue;
}
