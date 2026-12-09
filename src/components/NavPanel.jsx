import './NavPanel.css'

// isSelected and onSelect come from App, which keeps track of which page is open.
export default function NavPanel({ title, pos, isSelected, onSelect }) {
    return (
        <button
            // Add the "selected" class only when this panel is the open page
            className={isSelected ? 'nav-panel selected' : 'nav-panel'}
            style={{ left: pos.x, top: pos.y, width: pos.w, height: pos.h }}
            onClick={onSelect}
        >
            {title}
        </button>
    )
}
