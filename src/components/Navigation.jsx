import React from "react"
import { IoIosBook } from "react-icons/io"
import "./Navigation.css"

const Navigation = ({ showLibrary, bookCount, bookCountText, libraryOpen, toggleRef, inert }) => {
    return(
        <header className="navigation" inert={inert}>
            <button
                type="button"
                className="mylibrary"
                onClick={showLibrary}
                aria-expanded={libraryOpen}
                aria-controls="mitt-bibliotek"
                ref={toggleRef}
            >
                <IoIosBook className="bookicon" aria-hidden="true" focusable="false"/>
                <span className="bookcount" aria-hidden="true">{bookCount}</span>
                Mitt bibliotek
                <span className="visually-hidden">, {bookCountText}</span>
            </button>
        </header>
    )
}

export default Navigation
