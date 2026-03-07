1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Answer: 
# getElementById()
getElementById() is used to select one element by its ID.
- ID must be unique in a webpage.
- It returns only one element.

# getElementsByClassName()
getElementsByClassName() selects all elements with the same class name.
- Many elements can have the same class.
- It returns an HTMLCollection (array-like list).

# querySelector()
querySelector() selects the first element that matches a CSS selector.
- You can use id, class, tag, or any CSS selector.

# querySelectorAll()
querySelectorAll() selects all elements that match a CSS selector.

<!-- ************************************************************** -->

2. How do you create and insert a new element into the DOM?
Answer:
# Create a New Element
Use document.createElement() to create an element.
const newElement = document.createElement("p");
This creates a new <p> element.

# Add Content to the Element
You can add text using textContent or innerText.
newElement.textContent = "This is a new paragraph";

# Insert the Element into the DOM
document.body.appendChild(newElement);
Now the paragraph will appear on the webpage.

<!-- *************************************************************** -->

3. What is Event Bubbling? And how does it work?
Answer:
Event Bubbling is a type of event propagation in the DOM where an event starts at the most specific element (the target) and then bubbles up to its parent elements, all the way to the <html> element.

Think of it like water bubbling up from a small container to bigger containers above it.

# How It Works
HTML:
<div id="parent">
  <button id="child">Click Me</button>
</div>

Add event listeners:
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", () => {
  console.log("Child clicked");
});

Output:
Child clicked
Parent clicked

- The event first triggers on the target element (child).
- Then it bubbles up to its parent (div#parent).
- Then to <body> and <html> (if listeners exist).

<!-- *************************************************************** -->

4. What is Event Delegation in JavaScript? Why is it useful?
Answer:
Event Delegation is a technique in JavaScript where you attach a single event listener to a parent element instead of adding listeners to multiple child elements.
- The parent “listens” for events that bubble up from its children.
- Then you check the event target to see which child was clicked.

Why Its Useful:
Less Memory / Fewer Listeners
- Instead of adding a click listener to 10, 20, or 100 elements, you add just one to the parent.
Works for Dynamic Elements
- If you add new child elements after the page loads, you don’t need to add new listeners.
- The parent listener automatically works for them.
Cleaner Code
- One listener instead of multiple easier to manage.

<!-- ****************************************************************** -->

5. What is the difference between preventDefault() and stopPropagation() methods?
Answer:
# preventDefault()
- Purpose: Stops the default browser behavior of an element.
- It does NOT stop the event from bubbling.

# stopPropagation()
- Purpose: Stops the event from bubbling up (or capturing down) the DOM.
- It does NOT stop the default browser action.