import './NavPanel.css'

export default function NavPanel({title, pos}) {


    return (
        <button
            className="nav-panel"
            style={{ left: pos.x, top: pos.y, width: pos.w, height: pos.h }}
        >
            {title}
        </button>
    )
}
