import "./popup.css";

const Popup = ({text}) => {
    return (
        <div className={"filter-box"}>
            <div className={"popup-container"}>
                <p className={"close-btn"}>X</p>
                {text && <p>{text}</p>}
                {!text && <p>akcja wykonana pomyślnie</p>}
            </div>
        </div>
    )
}

export default Popup;