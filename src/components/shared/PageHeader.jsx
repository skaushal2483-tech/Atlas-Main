import "../../styles/shared/PageHeader.css";

function PageHeader({ eyebrow, title, highlight, description }) {
  return (
    <header className="page-header">
      <div className="page-header-eyebrow">
        <span className="page-header-eyebrow-line" />
        <span>{eyebrow}</span>
        <span className="page-header-eyebrow-line" />
      </div>

      <h1 className="page-header-title">
        {title}
        <span className="page-header-title-highlight">{highlight}</span>
      </h1>

      <p className="page-header-description">{description}</p>

      <div className="page-header-divider" aria-hidden="true">
        <span className="page-header-divider-line" />
        <span className="page-header-divider-mark" />
        <span className="page-header-divider-line" />
      </div>
    </header>
  );
}

export default PageHeader;
