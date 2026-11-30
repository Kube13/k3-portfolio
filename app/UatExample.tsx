import type { Language } from "./portfolio-copy";

export default function UatExample({ language = "en" }: { language?: Language }) {
  const burmese = language === "my";
  return <figure className="uat-example">
    <figcaption>{burmese ? "နမူနာဒေတာဖြင့် စစ်ဆေးပုံ" : "Validation example · Synthetic data"}</figcaption>
    <div><span>{burmese ? "ထည့်သွင်းထားသော field" : "Submitted field"}</span><code>MobilerNumber</code></div>
    <div><span>{burmese ? "မျှော်မှန်းထားသော field" : "Expected field"}</span><code>MobileNumber</code></div>
    <p>{burmese ? "Field အမည်ကို ပြင်ပြီး request ကို ပြန်စစ်ပါ။" : "Correct the field name, then validate the request again."}</p>
  </figure>;
}
