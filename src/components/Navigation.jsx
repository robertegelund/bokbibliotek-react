import React from "react"
import { IoIosBook } from "react-icons/io"
import "./Navigation.css"

const Navigation = ({ showLibrary, bookCount, libraryOpen, toggleRef, inert }) => {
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
                <span className="visually-hidden">, {bookCount} {bookCount === 1 ? "bok" : "bøker"}</span>
            </button>
        </header>
    )
}

export default Navigation
