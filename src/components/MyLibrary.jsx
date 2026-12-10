import React from "react"
import { IoMdTrash } from "react-icons/io"
import "./MyLibrary.css"

const MyLibrary = ({ number, cover, title, removeFromLibrary }) => {
    return(
        <li className="librarybooks">
            <div className="librarycoversection">
                <img className="librarycover" src={cover} alt={title} />
                <div className="libraryoverlay">
                    <button
                        type="button"
                        className="removebtn"
                        title="Slett fra bibliotek"
                        aria-label={`Slett ${title} fra biblioteket`}
                        onClick={() => removeFromLibrary(number)}
                    >
                        <IoMdTrash aria-hidden="true" focusable="false"/>
                    </button>
                </div>
            </div>
        </li>
    )
}

export default MyLibrary
