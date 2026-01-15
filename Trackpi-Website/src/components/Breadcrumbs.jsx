import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const Breadcrumbs = () => {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(path => path);

  // Generate breadcrumb data for schema markup
  const breadcrumbList = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://trackpi.in/"
    },
    ...paths.map((path, index) => ({
      "@type": "ListItem",
      "position": index + 2,
      "name": decodeURIComponent(path),
      "item": `https://trackpi.in/${paths.slice(0, index + 1).join("/")}`
    }))
  ];

  return (
    <>
      {/* Breadcrumb Schema Markup */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbList
          })}
        </script>
      </Helmet>

      {/* Breadcrumb UI */}
      <nav aria-label="breadcrumb" className="breadcrumb-container" style={{ margin: "0", padding: "0" }}>
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          {paths.map((path, index) => {
            const route = `/${paths.slice(0, index + 1).join("/")}`;
            return (
              <li key={index} className="breadcrumb-item">
                {index === paths.length - 1 ? (
                  <span>{decodeURIComponent(path)}</span>
                ) : (
                  <Link to={route}>{decodeURIComponent(path)}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;
