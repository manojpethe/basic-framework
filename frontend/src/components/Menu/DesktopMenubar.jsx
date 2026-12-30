import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./DesktopMenubar.css";

const DEFAULT_MENUS = [
  {
    label: "File",
    items: [
      { label: "New File", shortcut: "Ctrl+N" },
      {
        label: "Open...",
        shortcut: "Ctrl+O",
        onClick: () => console.log("Hello from open menu..."),
      },
      { type: "separator" },
      { label: "Save", shortcut: "Ctrl+S" },
      { label: "Exit" },
    ],
  },
  {
    label: "Edit",
    items: [
      { label: "Undo", shortcut: "Ctrl+Z" },
      { label: "Redo", shortcut: "Ctrl+Y" },
      { type: "separator" },
      { label: "Cut", shortcut: "Ctrl+X" },
      { label: "Copy", shortcut: "Ctrl+C" },
      { label: "Paste", shortcut: "Ctrl+V" },
    ],
  },
  {
    label: "View",
    items: [
      { label: "Zoom In", shortcut: "Ctrl++" },
      { label: "Zoom Out", shortcut: "Ctrl+-" },
      { label: "Full Screen", shortcut: "F11" },
    ],
  },
  {
    label: "Module",
    items: [
      { label: "Home", shortcut: "Ctrl+J", path: "/home" },
      { label: "Dashboard", shortcut: "Ctrl+L", path: "/dashboard" },
      { label: "Reports", shortcut: "Ctrl+R", path: "/reports" },
    ],
  },
];

export default function DesktopMenubar({ menus = DEFAULT_MENUS }) {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const menubarRef = useRef(null);
  const navigate = useNavigate();

  const isMenuActive = openMenuIndex !== null;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menubarRef.current && !menubarRef.current.contains(e.target)) {
        setOpenMenuIndex(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenuIndex(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleTriggerClick = (index) => {
    setOpenMenuIndex((prev) => (prev === index ? null : index));
  };

  const handleTriggerMouseEnter = (index) => {
    if (isMenuActive && openMenuIndex !== index) {
      setOpenMenuIndex(index);
    }
  };

  const handleItemClick = (item) => {
    item.onClick?.();
    if (item.path) {
      navigate(item.path);
    }
    setOpenMenuIndex(null);
  };

  return (
    <nav className="desktop-menubar" ref={menubarRef} role="menubar">
      {menus.map((menu, menuIndex) => {
        const isOpen = openMenuIndex === menuIndex;

        return (
          <div
            key={menu.label}
            className={`menu-item${isOpen ? " open" : ""}`}
          >
            <button
              type="button"
              className="menu-trigger"
              aria-expanded={isOpen}
              onClick={() => handleTriggerClick(menuIndex)}
              onMouseEnter={() => handleTriggerMouseEnter(menuIndex)}
            >
              {menu.label}
            </button>

            <ul className="dropdown" role="menu">
              {menu.items.map((item, itemIndex) =>
                item.type === "separator" ? (
                  <li key={`sep-${itemIndex}`} className="separator" />
                ) : (
                  <li key={item.label}>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleItemClick(item)}
                    >
                      {item.label}
                      {item.shortcut && <span>{item.shortcut}</span>}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
