import { PageMeta } from "@/components/shared/page-meta";
import Error404 from "./index";

export default function Error404Page() {
  return (
    <div>
      <PageMeta
        title="React.js 404 Page | Nimbus Admin"
        description="This is React.js 404  page for Nimbus Admin"
      />
      <Error404 />
    </div>
  );
}
