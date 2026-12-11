import React, { useState, useRef, useEffect } from 'react'
import { IoIosSearch, IoMdCloseCircle } from "react-icons/io"
import BookOverview from "./BookOverview"
import MyLibrary from "./MyLibrary"
import Navigation from "./Navigation"
import knausbooks from "../files/knausbooks"
import "./BookDataAndSearch.css"

const countText = (n) => `${n} ${n === 1 ? "bok" : "bøker"}`

const BookDataAndSearch = () => {
    const [books, setBooks] = useState(knausbooks)
    const [libraryBooks, setLibraryBooks] = useState([])
    // "closed" | "open" | "closing"
    const [libraryState, setLibraryState] = useState("closed")
    const [status, setStatus] = useState("")

    const toggleRef = useRef(null)
    const closeRef = useRef(null)
    const returnFocus = useRef(false)

    const libraryVisible = libraryState !== "closed"

    // Flytt fokus inn i biblioteket når det åpnes, og tilbake til knappen når det lukkes.
    // Gjøres etter render, fordi resten av siden er inert mens biblioteket er åpent.
    useEffect(() => {
        if (libraryState === "open") closeRef.current?.focus()
        if (libraryState === "closed" && returnFocus.current) {
            returnFocus.current = false
            toggleRef.current?.focus()
        }
    }, [libraryState])

    const bookSearch = (e) => {
        const result = knausbooks.filter(knausbook => knausbook.title.toLowerCase().includes(e.target.value.toLowerCase()))
        setBooks(result)
        setStatus(`${countText(result.length)} funnet`)
    }

    const showLibrary = () => setLibraryState("open")
    const hideLibrary = () => setLibraryState("closing")

    const onLibraryAnimationEnd = () => {
        if (libraryState === "closing") {
            returnFocus.current = true
            setLibraryState("closed")
        }
    }

    const onLibraryKeyDown = (e) => {
        if (e.key === "Escape") hideLibrary()
    }

    // Returnerer om boken ble lagt til; samme bok kan bare ligge én gang i biblioteket
    const addToLibrary = (book) => {
        if (libraryBooks.includes(book)) {
            setStatus(`${book.title} er allerede i biblioteket.`)
            return false
        }
        setLibraryBooks([...libraryBooks, book])
        setStatus(`${book.title} er lagt til i biblioteket. Du har ${countText(libraryBooks.length + 1)} i biblioteket.`)
        return true
    }

    const removeFromLibrary = (i) => {
        const libraryCopy = [...libraryBooks]
        const [removed] = libraryCopy.splice(i, 1)
        setLibraryBooks(libraryCopy)
        setStatus(`${removed.title} er slettet fra biblioteket. Du har ${countText(libraryCopy.length)} i biblioteket.`)
        // Knappen som ble trykket forsvinner, så fokus flyttes til lukkeknappen
        closeRef.current?.focus()
    }

    return(
        <>
            <Navigation
                showLibrary={showLibrary}
                bookCount={libraryBooks.length}
                bookCountText={countText(libraryBooks.length)}
                libraryOpen={libraryVisible}
                toggleRef={toggleRef}
                inert={libraryVisible}
            />

            <main className="bookoverview" inert={libraryVisible}>
                <h1 className="visually-hidden">Karl Ove Knausgårds bøker</h1>
                <div className="searchsection" role="search">
                    <IoIosSearch className="searchicon" aria-hidden="true" focusable="false"/>
                    <label htmlFor="booksearch" className="visually-hidden">Søk på bok</label>
                    <input id="booksearch" className="booksearch" type="text" placeholder="Søk på bok" onInput={bookSearch}/>
                </div>

                <ul className="bookcontainer" aria-label="Bøker">
                    {
                        books.map(book =>
                            <BookOverview key={book.title} cover={book.cover} published={book.published} title={book.title} addToLibrary={() => addToLibrary(book)} />
                    )}
                </ul>
            </main>

            <section
                id="mitt-bibliotek"
                className={`librarycontainer is-${libraryState}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="mitt-bibliotek-tittel"
                hidden={!libraryVisible}
                onAnimationEnd={onLibraryAnimationEnd}
                onKeyDown={onLibraryKeyDown}
            >
                <h2 id="mitt-bibliotek-tittel" className="visually-hidden">Mitt bibliotek</h2>
                <button type="button" className="xclose" onClick={hideLibrary} ref={closeRef} aria-label="Lukk biblioteket">
                    <IoMdCloseCircle aria-hidden="true" focusable="false"/>
                </button>
                <ul className="librarylist">
                    {
                        libraryBooks.map( (libraryBook, i) =>
                            <MyLibrary key={libraryBook.title} number={i} cover={libraryBook.cover} title={libraryBook.title} removeFromLibrary={removeFromLibrary} />
                    )}
                </ul>
            </section>

            <p className="visually-hidden" role="status">{status}</p>
        </>
    )}

export default BookDataAndSearch
