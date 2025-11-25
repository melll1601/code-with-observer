class MainLibrary{

    #subscribers = []

    addSubscriber(sub){
        this.#subscribers.push(sub)
    }



    addNewBook(book){
        this.notifyAllSubscribers(book)
    }

    notifyAllSubscribers(book){
        this.#subscribers.forEach((sub) => {
            sub.update(book)
        })
    }
}

module.exports = { MainLibrary }