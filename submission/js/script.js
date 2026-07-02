//the first task: loop rendered dynamic content
//const- makes a constant variable called harvestItems(stores an array of objects)
const harvestItems =[
    //the objects are the blocks {..}
    {//object number 0
        //key: 'name'  value: 'organic fresh produce'
        name: "Organic Fresh Produce",
        description: "Crisp, chemical-free leafy greens, heirloom tomatoes,root crops and seasonal orchard fruits harvested within 24 hours of market day.",
        image: "images/farmersatMarula.png",
        alt: "Baskets of crisp green kale and bright red radishes at a market."
    },
    {//object number 1
        name: "Zero-Waste Bulk Fill",
        description: "Bring your own canvas totes and jars. Stock up on clean ancient grains, unrefined heritage flours, cold-pressed oils, and seed mixes.",
        image: "images/CerealsatMarula.png",
        alt: "Glass jars filled with lentils, seeds, and oats."
    },
    {//object number 2
        name: "Local Artisan Goods",
        description: "A variety of fresh organic foods sold at the market.",
        image: "images/greeensatmarula.png",
        alt: "Jars of golden wild honey and homemade fruit preserves." 
    }
];//these square brackets hold arrays- there are 2 total objects (0,1,2)

//to test if the loop is running correctly we use console.log
console.log(harvestItems); //will show the whole array
console.log(harvestItems[1]); //will show object number 2
console.log(harvestItems[2].description); //will show "A variety of fresh organic foods sold at the market."

//this part selects the container that the cards will be added
const harvestGrid = document.querySelector(".harvest-grid");

//now we will use forEach as the loop- it loops throught the array to build the cards dynamically
harvestItems.forEach(item=> {
    //test if the loop is running
    console.log("Looping the item: ", item);
    console.log("Name of item: ",item.name);
    //CreateElement-creates a new article element(in this case a new card for each item)
    const card = document.createElement("article");
    card.classList.add("harvest-card");
    //Always use the '+' sign when building the html :)!
    card.innerHTML=
        "<img src= " +item.image+ "alt= " +item.alt+ ">" +
        "<h3>" + item.name + "</h3>" +
        "<p>" + item.description + "</p>";
    //these adds the card to the grid/page
    harvestGrid.appendChild(card);    
});
//task two:Dynamically add and remove elements
//use the createElement(), appendChild(), remove()
//the document.querySelector finds the elements from my HTML by their ID or selector
let wishlistInput = document.querySelector("#wishlistInput"); // textbox(input)
let addWishListButton = document.querySelector("#wishListForm button"); // add button
let wishlistItems = document.querySelector("#wishlistItems"); // UL-unordered list

// Add new item
//when the button is clicked it runs the function
addWishListButton.addEventListener("click", event => {
  event.preventDefault(); // stop form submission(stops form from refreshing the page when you click the button)

  if (wishlistInput.value !== "") { //whatever the user types
    console.log("You typed: " + wishlistInput.value);

    // Creates a new list item
    let li = document.createElement("li");
    li.textContent = wishlistInput.value;//sets the test to the user input

    // Create delete button
    let button = document.createElement("button");
    button.textContent = "Delete";

    // Attach remove event
    //each delete button gets its own event listener
    button.addEventListener("click", event => {
      li.remove();//li- is the parent
    });

    // nests the button into the li
    li.appendChild(button);

    // Appends the li to UL(adds new 'li' with the delete button to the 'ul')
    wishlistItems.appendChild(li);

    // Clears the input
    wishlistInput.value = "";//user can input new wish without manually deleting the old text
  } else {
    alert("Please type a wish.");//if the input is empty it displays this
  }
});

//task 3: Form handling with validation feedback
//i will use event.preventDefault(), .value, .textContent/.innerHTML
let feedbackForm = document.querySelector("#feedbackForm"); // form- where the user types in their details
let feedbackOutput = document.querySelector("#feedbackOutput"); // div-where the validation message or feedback will show

//sign of submission basically
feedbackForm.addEventListener("submit", event => {
  event.preventDefault(); // stop default form submission(allows you to read the feeback that was put)

  // Get values
  let nameInput = document.querySelector("#fanName");
  let emailInput = document.querySelector("#fanEmail");
  let messageInput = document.querySelector("#fanMessage");

 //reads the values that have been put in the fields
  let name = nameInput.value;
  let email = emailInput.value;
  let message = messageInput.value;

  // Validation(if any field is empty it will display the message in red)
  if (name == "" || email == "" || message == "") {
    feedbackOutput.textContent = "Please fill in all fields!";
    feedbackOutput.style.color = "red";
  } else if (!email.includes("@")) {//if the email does not contain the '@' its invalid
    feedbackOutput.textContent = "Invalid email format!";
    feedbackOutput.style.color = "red";
  } else {
    //the success message that will be displayed
    feedbackOutput.innerHTML =
      "<b>Feedback Submitted :)</b><br>" +
      "<p>Name: " + name + "</p>" +
      "<p>Email: " + email + "</p>" +
      "<p>Message: " + message + "</p>";

    feedbackOutput.style.color = "green";

    // Clear inputs(so that the user can type new feedback)
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
  }
});

//task 4: Persistent state with localStorage
//Basically here we want it to remember the wishlist item one input even though you refresh the page
let wishlistInput = document.querySelector("#wishlistInput"); 
let addWishListButton = document.querySelector("#wishListForm button"); 
let wishlistItems = document.querySelector("#wishlistItems"); 

// Load saved items when page reloads
window.addEventListener("load", event => {
    //JSON.parse coverts the string into usable js array
  let savedItems = JSON.parse(localStorage.getItem("wishlist")) || [];//ensures you always have an array even when local storage is empty
  savedItems.forEach(itemText => {
    addWishlistItem(itemText);
  });
});

// Function to create and append a wishlist item(creates a new li with the item text)
function addWishlistItem(text) {
  let li = document.createElement("li");
  li.textContent = text;

  //creates a delete button
  let button = document.createElement("button");
  button.textContent = "Delete";

  //attaches a click event(when button is clicked the item is removed from page and we call saveWishlist to update local storage)
  button.addEventListener("click", event=> {
    li.remove();
    saveWishlist(); // update localStorage after deletion
  });

  //the li is added to the ul
  li.appendChild(button);
  wishlistItems.appendChild(li);
}

// Add new item
addWishListButton.addEventListener("click", event => {
  event.preventDefault();//prevents it from refreshing when the add button is clicked

  if (wishlistInput.value !="") {
    addWishlistItem(wishlistInput.value);//when the input isnt empty we call this addWishlistItem()
    saveWishlist(); // save after adding- updates the localStorage
    wishlistInput.value = "";//clear the input box
  } else {
    alert("Please type a wish.");//displayed when the input box is empty
  }
});

// Save current wishlist to localStorage
function saveWishlist() {
  let items = [];
  wishlistItems.querySelectorAll("li").forEach(li => {
    // remove the "Delete" text from button when saving
    let textOnly = li.firstChild.textContent;
    items.push(textOnly);//pushes each text into an array
  });
  //saves the array into localStorage as a string
  localStorage.setItem("wishlist", JSON.stringify(items));
}
// this is what the above does in short;( so that the wishlist survives page reload)
    //Add item- is saved in the localStorage
    //Delete item- the localStorage updates
    //Reload page- the items are reloaded from the localStorage

//task 5: the banner(click to reveal)    
let bannerImage = document.querySelector("#bannerImage");
let bannerCaption = document.querySelector("#bannerCaption");

banner.addEventListener("click", () => {
  // Toggle caption visibility when banner is clicked
  bannerCaption.classList.toggle("hidden");
});
//the page with load then the banner shows but caption hidden. Then click the banner for caption to appear and click again for it disappear.