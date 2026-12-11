import React, { useState } from "react"
import { IoIosAddCircle } from "react-icons/io"
import "./BookOverview.css"

const BookOverview = ({ cover, title, published, addToLibrary }) => {
    // Kort melding over omslaget etter klikk. id endres ved hvert klikk, slik at
    // elementet monteres på nytt og animasjonen starter på nytt også ved raske klikk.
    const [notice, setNotice] = useState(null)
    // Som før: etter et museklikk skjules overlegget til musepekeren forlater omslaget
    const [overlaySuppressed, setOverlaySuppressed] = useState(false)

    const add = () => {
        const text = addToLibrary() ? "Lagt til i biblioteket!" : "Allerede i biblioteket"
        setOverlaySuppressed(true)
        setNotice(prev => ({ text, id: (prev?.id ?? 0) + 1 }))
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
                {notice && (
                    <div
                        key={notice.id}
                        className="addedoverlay is-visible"
                        onAnimationEnd={() => setNotice(null)}
                        aria-hidden="true"
                    >
                        <p className="added">{notice.text}</p>
                    </div>
                )}
            </div>
            <h2 className="title">{title}</h2>
            <p className="published"><b>{published}</b></p>
        </li>
    )}

export default BookOverview
