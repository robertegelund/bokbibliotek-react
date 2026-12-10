import React, { useState } from "react"
import { IoIosAddCircle } from "react-icons/io"
import "./BookOverview.css"

const BookOverview = ({ number, cover, title, published, addToLibrary }) => {
    const [justAdded, setJustAdded] = useState(false)
    // Som før: etter et museklikk skjules overlegget til musepekeren forlater omslaget
    const [overlaySuppressed, setOverlaySuppressed] = useState(false)

    const add = () => {
        addToLibrary(number)
        setOverlaySuppressed(true)
        setJustAdded(true)
    }

    return(
        <li className="books">
            <div className="coversection" onMouseLeave={() => setOverlaySuppressed(false)}>
                <img className="cover" src={cover} alt="" />
                <div className={`coveroverlay${overlaySuppressed ? " is-suppressed" : ""}`}>
                    <button
                        type="button"
                        className="addbtn"
                        title="Legg til i bibliotek"
                        aria-label={`Legg ${title} til i biblioteket`}
                        onClick={add}
                    >
                        <IoIosAddCircle aria-hidden="true" focusable="false"/>
                    </button>
                </div>
                <div
                    className={`addedoverlay${justAdded ? " is-visible" : ""}`}
                    onAnimationEnd={() => setJustAdded(false)}
                    aria-hidden="true"
                >
                    <p className="added">Lagt til i biblioteket!</p>
                </div>
            </div>
            <h2 className="title">{title}</h2>
            <p className="published"><b>{published}</b></p>
        </li>
    )}

export default BookOverview
