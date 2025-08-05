const arr = [6, 3, 9, 7, 1, 2, 5, 4, 8];
// negative value indicate that the first argument is less than the second argument then it will be sorted in ascending order
// positive value indicate that the first argument is greater than the second argument then it will be sorted in descending order
// it also sort original array as well
// the draw back of using sort directly mutate the original data which is not the requirement
// to save this we first copy original data and then apply sort on it
// for that we use slice method which create a shallow copy of the array

// const sortedArr = arr.sort((a, b) => a - b);
const sortedArr = arr.slice().sort((a, b) => a - b);
sortedArr;
arr;

// now applaying sort on object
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
        // numberOfReviews: 1876,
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

const bookObj = getBooks();
const sortedBookOnReviews = bookObj
  .slice()
  .sort(
    (a, b) =>
      a.reviews.goodreads.numberOfReviews - b.reviews.goodreads.numberOfReviews
  );

sortedBookOnReviews;
