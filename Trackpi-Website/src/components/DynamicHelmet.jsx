import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

function DynamicHelmet() {
  const location = useLocation();
  const canonicalUrl = `https://trackpi.in${location.pathname}`;

  return (
    <Helmet>
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}

export default DynamicHelmet;
