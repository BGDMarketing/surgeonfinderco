// Converted from the original prototype markup.
import Link from "next/link";

export default function ProtoBannerView() {
  return (
    <div className="proto" role="note">
      Prototype build — all surgeons, organisations and content shown are fictional samples. Search and forms run locally and send no data.{" "}
      <Link href="/build-notes/">See build notes</Link>
    </div>
  );
}
