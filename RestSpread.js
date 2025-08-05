const books = [
  {
    id: 1,
    title: "The Silent Echo",
    publicationDate: "2021-05-15",
    genre: ["Psychological Thriller", "Mystery", "Contemporary Fiction"],
    author: {
      name: "Eliza Morgan",
      nationality: "British",
      otherWorks: ["Whispers in Time", "Faded Memories"],
    },
    translation: {
      isTranslated: true,
      originalLanguage: "English",
      availableLanguages: ["Spanish", "French", "German"],
    },
    reviews: {
      goodreads: {
        rating: 4.2,
        numberOfReviews: 3567,
        topReview: "A masterpiece of modern literature.",
      },
      librarything: {
        rating: 4.0,
        numberOfReviews: 1298,
        recommendedFor: "Fans of psychological thrillers",
      },
    },
  },
  {
    id: 2,
    title: "Code of Shadows",
    publicationDate: "2019-11-03",
    genre: ["Techno-thriller", "Mystery", "Science Fiction"],
    author: {
      name: "James Patterson",
      nationality: "American",
      otherWorks: ["Digital Fortress", "Midnight Protocol"],
    },
    translation: {
      isTranslated: false,
      originalLanguage: "English",
      availableLanguages: [],
    },
    reviews: {
      goodreads: {
        rating: 4.5,
        numberOfReviews: 8942,
        topReview: "Couldn't put it down. A thrilling techno-adventure.",
      },
      librarything: {
        rating: 4.3,
        numberOfReviews: 2541,
        recommendedFor: "Tech enthusiasts and mystery lovers",
      },
    },
  },
  {
    id: 3,
    title: "Sakura Dreams",
    publicationDate: "2020-08-22",
    genre: ["Historical Fiction", "Cultural", "Drama"],
    author: {
      name: "Haruki Yamamoto",
      nationality: "Japanese",
      otherWorks: ["Cherry Blossom Winter", "Tokyo Memories"],
    },
    translation: {
      isTranslated: true,
      originalLanguage: "Japanese",
      availableLanguages: ["English", "Chinese", "Korean", "French"],
    },
    reviews: {
      goodreads: {
        rating: 4.8,
        numberOfReviews: 6723,
        topReview: "A beautiful cultural journey through post-war Japan.",
      },
      librarything: {
        rating: 4.7,
        numberOfReviews: 3102,
        recommendedFor: "Historical fiction enthusiasts",
      },
    },
  },
  {
    id: 4,
    title: "Desert Horizons",
    publicationDate: "2022-01-10",
    genre: ["Literary Fiction", "Cultural", "Adventure"],
    author: {
      name: "Fatima Al-Mansour",
      nationality: "Egyptian",
      otherWorks: ["Cairo Nights", "The Last Oasis"],
    },
    translation: {
      isTranslated: true,
      originalLanguage: "Arabic",
      availableLanguages: ["English", "French", "German", "Spanish", "Italian"],
    },
    reviews: {
      goodreads: {
        rating: 4.3,
        numberOfReviews: 2895,
        topReview: "Beautifully written tale of survival and redemption.",
      },
      librarything: {
        rating: 4.1,
        numberOfReviews: 1245,
        recommendedFor: "Readers interested in Middle Eastern literature",
      },
    },
  },
  {
    id: 5,
    title: "Quantum Paradox",
    publicationDate: "2023-03-17",
    genre: ["Science Fiction", "Hard Sci-Fi", "Speculative Fiction"],
    author: {
      name: "Elena Kuznetsova",
      nationality: "Russian",
      otherWorks: ["String Theory", "The Multiverse Hypothesis"],
    },
    translation: {
      isTranslated: true,
      originalLanguage: "Russian",
      availableLanguages: ["English", "German", "Chinese"],
    },
    reviews: {
      goodreads: {
        rating: 4.6,
        numberOfReviews: 4123,
        topReview:
          "Mind-bending science fiction with real scientific principles.",
      },
      librarything: {
        rating: 4.5,
        numberOfReviews: 1876,
        recommendedFor: "Fans of hard sci-fi and physics enthusiasts",
      },
    },
  },
];

function getBooks() {
  return books;
}

function getBook(id) {
  return books.find((book) => book.id === id);
}

const BooksArr = getBooks();

const bookObject = getBook(5);

// const {
//   title,
//   author: { name },
//   reviews: {
//     goodreads: { rating },
//     librarything: { numberOfReviews },
//   },
// } = bookObject;

const { genre } = bookObject;

// const [el1, el2] = genre;
// below is the rest operator
// it is used to collect the remaining elements of an array into a new array
// the rest operator must be the last parameter in the destructuring assignment
// el1 = genre[0]
// remainig = genre[1]...genre[genre.length - 1] it actually become an array of remaining elements
// const [el1, el2, ...remainig] = genre;
const [el1, ...remaining] = genre;

// console.log(title, name, rating, numberOfReviews);
// console.log(el1, remaining);

//below is the spread operator
// it is used to spread the elements of an array into a new array or object
// the spread operator can be used in any position in the destructuring assignment
const newGenreArr = [genre, "New Genre"];
// above sturcture is not correct it will create an array of arrays such as [[all the elements of genre], 'New Genre']
// console.log(newGenreArr);

// to fix this we can use the spread operator to spread the elements of the genre array into the new array
const newGenreArr2 = [...genre, "New Genre"]; // now all the elements of genre become the part of new array and not as subarray
// now the newGenreArr2 will be ['Psychological Thriller', 'Mystery', 'Contemporary Fiction', 'New Genre']
// console.log(newGenreArr2);

// above is the implementation of spread and rest operator in arrays
// now let's see how to use it in objects
// suppose i want to update or add new property to an object
// i can do it by using the spread operator

const updateBook = { bookObject, MoviePublicationDate: "2023-10-10" };
console.log(updateBook);
// it will create a new object with the same properties as bookObject and add a new property MoviePublicationDate to it
// but it will not update the bookObject object itself updateBook = {{complete book object}, MoviePublicationDate: '2023-10-10'}
// but our consern is to update the bookObject object itself by adding moviePublicationDate property to it
const updateBook2 = { ...bookObject, MoviePublicationDate: "2023-10-10" };
// sytax is {...old object, new property: value, overwrite old property: new value}
console.log(updateBook2);
// it is how to override properties on an object inside an object if the there is no object
// and only one parent object of the properity then simply write the override property as we did to add new property but for that name should be same with
const updateBook3 = {
  ...bookObject,
  MoviePublicationDate: "2023-10-10",
  translation: {
    ...bookObject.translation,
    isTranslated: false,
  },
};
console.log(updateBook3);
