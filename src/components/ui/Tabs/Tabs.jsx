import "./Tabs.css";

function Tabs({ tabs, activeTab, onChange }) {

  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <button
        type="button"
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          className={`tabs__tab ${activeTab === tab.id ? "tabs__tab--active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
