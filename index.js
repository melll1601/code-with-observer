const { BiographyLibrary, TechnologyLibrary, SciFiLibrary } = require("./listeners");
const {MainLibrary} = require("./publisher");

const mainLibrary = new MainLibrary()

const biographyLibrary = new BiographyLibrary()
const technologyLibrary = new TechnologyLibrary()
const sciFiLibrary = new SciFiLibrary()

mainLibrary.addSubscriber(biographyLibrary)
mainLibrary.addSubscriber(sciFiLibrary)

biographyLibrary.listBooks()
technologyLibrary.listBooks()
sciFiLibrary.listBooks()

console.log('-------------------------------')


mainLibrary.addNewBook({title: 'Biografia de Hugo Deleon' , category:'biography' })
mainLibrary.addNewBook({title: 'Clean Code' , category:'tech' })
mainLibrary.addNewBook({title: 'O guia dos mochileiros da galaxia' , category:'sci-fi' })

console.log('-------------------------------')

biographyLibrary.listBooks()
technologyLibrary.listBooks()
sciFiLibrary.listBooks()