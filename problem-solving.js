// Array Filtering and Mapping
const person = [
  {
    name: "mayesha",
    age: 26,
    gender: "female",
  },
  {
    name: "ayesha",
    age: 25,
    gender: "female",
  },
  {
    name: "utsho",
    age: 25,
    gender: "male",
  },
  {
    name: "Swapnil",
    age: 15,
    gender: "male",
  },
  {
    name: "tania",
    age: 22,
    gender: "female",
  },
];

const withoutFemale = (person) => {
  const onlyMale = person.filter((p) => p.gender === "male");
  const nameOfMale = onlyMale.map((maleName) => maleName.name);
  console.log(nameOfMale);
};

withoutFemale(person);

// Object Manipulation

const books = [
  {
    title: "suhashini",
    author: "soumy",
    year: 2010,
  },
  {
    title: "swapno bilash",
    author: "swapnil",
    year: 2009,
  },
  {
    title: "ushno",
    author: "utsho",
    year: 2011,
  },
  {
    title: "totini",
    author: "tania",
    year: 2015,
  },
];

const bookTitle = (books) => {
  const title = books.map((book) => book.title);
  console.log(title);
};

bookTitle(books);

// Function Composition

const square = (num) => {
  return num * num;
};
const double = (num) => {
  return num * 2;
};
const addFive = (num) => {
  return num + 5;
};
const compositeFunc = (num) => {
  const sqr = square(num);
  const dbl = double(sqr);
  const res = addFive(dbl);
  console.log(res);
  return res;
};

compositeFunc(7);

// Sorting Objects

const cars = [
  {
    make: "test",
    model: "mdl",
    year: 2000,
  },
  {
    make: "test1",
    model: "mdl",
    year: 1999,
  },
  {
    make: "test4",
    model: "mdl",
    year: 2005,
  },
  {
    make: "test2",
    model: "mdl",
    year: 2001,
  },
];

const sortByYear = (cars) => {
  const res = cars.sort((a, b) => a.year - b.year);
  return res;
};

console.log(sortByYear(cars));

// Find and Modify
const findAndModifyPersonInfo = (personName, age) => {
  const findPersonByName = person.find((p) => p.name === personName);
  if (findPersonByName) {
    findPersonByName.age = age;
  } else {
    return "Person not found.";
  }
  return person;
};
console.log(findAndModifyPersonInfo("mayesha", 27));

// Array Reduction
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const sunOfEvenNumbers = (numbers) => {
  const evenSum = numbers.reduce((sum, num) => {
    if (num % 2 == 0) {
      //   console.log(sum, num);
      return sum + num;
    }
    return sum;
  }, 0);
  return evenSum;
};
console.log(sunOfEvenNumbers(numbers));

// Leap Year Checker
const leapYear = (year) => {
  if ((year % 4 == 0 && year % 100 !== 0) || year % 400 == 0) {
    return year + " is a leap year.";
  } else {
    return year + " is not a leap year.";
  }
};
console.log(leapYear(2020));

// Unique Values
const arr = [1, 1, 2, 3, 4, 5, 6, 7, 5, 8, 4, 91];
const removeDuplicateValue = (arr) => {
  const newArr = [];
  arr.forEach((num) => {
    if (!newArr.includes(num)) {
      return newArr.push(num);
    }
  });
  return newArr;
};
console.log(removeDuplicateValue(arr));

// Advanced Sorting
const students = [
  {
    name: "mayesha",
    grades: [5.0, 5.0, 4.5],
  },
  {
    name: "utsho",
    grades: [4.0, 5.0, 4.5],
  },
  {
    name: "swapnil",
    grades: [5.0, 5.0, 5.0],
  },
  {
    name: "smorony",
    grades: [3.0, 4.0, 3.5],
  },
  {
    name: "tania",
    grades: [5.0, 5.0, 5.0],
  },
];

const sortByAvgGrade = (students) => {
  const sorted = students.sort((a, b) => {
    const bAvg =
      b.grades.reduce((sum, grade) => sum + grade, 0) / b.grades.length;
    const aAvg =
      a.grades.reduce((sum, grade) => sum + grade, 0) / a.grades.length;
    return bAvg - aAvg;
  });

  return sorted;
};
console.log(sortByAvgGrade(students));

// Functional Programming - Reduce
const items = [
  {
    name: "Apple",
    quantity: 3,
    price: 10,
  },
  {
    name: "Banana",
    quantity: 2,
    price: 5,
  },
  {
    name: "Orange",
    quantity: 5,
    price: 8,
  },
];

const totalValue = (items) => {
    const price = items.reduce((sum, item)=>{
        let itemPrice = item.quantity*item.price
        return sum+itemPrice
    }, 0)

    return price
}

console.log("Total Price : ",totalValue(items))
