## plan:
runtime: gui -> localstorage (func3)
update calendar (calendar.render())

compile time: get param -> localstorage (func1)
localstorage -> gui (func3)
construct calendar (func2)


functions: 
1. reads get params, decodes them, checks if they already exist (if not - adds them)
2. (DONE) construct events - reads localstorage, creates an object to pass into eventSources of the calendar
3. (DONE) construct event card - given an event, build an html object representing it. dont forget proper eventlisteners. gets called with every event when the app launches or with 1 event when you click on add
4. (DONE)encode localstorage, create a link with base URL + each localstorage object as a get parameter. questionable security, but should work well

buttons:
1. (DONE) add button near the input field for adding a new source
2. (DONE) source card: checkbox: if its not ticked, func2 doesn't add the event to eventSources. remove button: erases the event from localstorage, the card from gui and re renders the page


## todos (possibly maybe)
- assign names to imports (when you open several links, new sources get grouped)
- instead of confirm(), give the user 3 buttons (keep old, override, append)
- choose timeline feature

less important
- better "click to copy" message on the share button
- localstorage is editable, which is a potential attack vector, since it gets passed into fullcalendar's sources. validating ics would be a proper move
- find a way to prevent the calendar from changing date when you update sources