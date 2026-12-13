import NotFoundContent from "@/components/NotFoundContent";
import { getSearchIndex } from "@/lib/data/cities";
import { getNotFoundLinks } from "@/lib/notFoundLinks";

export default function NotFound() {
  return <NotFoundContent searchIndex={getSearchIndex()} links={getNotFoundLinks()} />;
}
