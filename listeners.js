class BiographyLibrary {
    #books = []


    update(book) {
        if (book.category === 'biography'){
            this.#books.push(book.title)
        }
    }

    listBooks(){
        console.log('BiographyLibrary: ', this.#books)
    }
}

class TechnologyLibrary {
    #books = []


    update(book) {
        if (book.category === 'tech'){
            this.#books.push(book.title)
        }
    }

    listBooks(){
        console.log('TechnologyLibrary: ', this.#books)
    }

}

class SciFiLibrary {
    #books = []


    update(book) {
        if (book.category === 'sci-fi'){
            this.#books.push(book.title)
        }
    }

    listBooks(){
        console.log('SciFiLibrary: ', this.#books)
    }
}

module.exports ={
    SciFiLibrary,
    TechnologyLibrary,
    BiographyLibrary
}