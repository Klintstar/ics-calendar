import { Calendar } from 'fullcalendar'
import dayGridPlugin from 'fullcalendar/daygrid'
import timeGridPlugin from 'fullcalendar/timegrid';
import themePlugin from 'fullcalendar/themes/forma'
import iCalendarPlugin from '@fullcalendar/icalendar'

import 'fullcalendar/skeleton.css';
import 'fullcalendar/themes/forma/theme.css';
import 'fullcalendar/themes/forma/palettes/blue.css';

import LZString from 'lz-string'

// functions

function getSources() {
  let sources = [];
  for (let i = 0; i < localStorage.length; i++) {
    let source = localStorage.key(i);
    sources.push(source);
  }
  return sources;
}

function buildCard(source_link) {
  let li = document.createElement("li");
  li.style = "display: flex; gap: 10px; justify-content: flex-start; align-items:center; padding: 5px"

  let p = document.createElement("p");
  p.textContent = source_link;
  p.className = "link-display";

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = (localStorage.getItem(source_link) === "on") ? true : false;
  checkbox.addEventListener('change', (e) => {
    if (e.target.checked) {
      localStorage.setItem(source_link, "on")
    } else {
      localStorage.setItem(source_link, "off")
    }
    drawCalendar();
  });

  let button = document.createElement("button");
  button.textContent = "Delete";
  button.style = "height: 60%"
  button.addEventListener("click", () => {
    localStorage.removeItem(source_link)
    li.remove();
    drawCalendar();
  })

  li.appendChild(checkbox);
  li.appendChild(p);
  li.appendChild(button);

  return li;
}

function encodeSources() {
  let url = new URL(window.location.origin + window.location.pathname);
  let count = 0;
  for (let source of getSources()) {
    let encoded_source = LZString.compressToEncodedURIComponent(source);
    url.searchParams.set(count, encoded_source);
    count++;
  }
  return url;
}

function decodeSources() {
  let cur_sources = getSources();

  let new_sources = [];
  const params = new URL(window.location.href).searchParams.values();
  for (let param of params) {
    const param_decoded = LZString.decompressFromEncodedURIComponent(param);
    if (param_decoded && (!cur_sources.includes(param_decoded))) {
      new_sources.push(param_decoded);
    }
  }

  let add_values = true;
  if (!cur_sources.length == 0 && !new_sources.length == 0) {
    add_values = confirm("You already have sources saved, would you like to add new ones?");
  }

  if (add_values) {
    for (let new_source of new_sources) {
      localStorage.setItem(new_source, "on");
    }
  }
}

const calendarEl = document.getElementById("calendar");

function drawCalendar() {
  let contentHeight = undefined;
  let initialView = "timeGridWeek";
  if ((window.innerWidth / window.innerHeight) <= 0.65) {
    contentHeight = "75vh";
    initialView = "dayGridDay";
  }

  let events = []
  for (let source of getSources()) {
    if (localStorage.getItem(source) === "on") {
      events.push({
        url: source,
        format: 'ics'
      })
    }
  }

  const calendar = new Calendar(calendarEl, {
    plugins: [themePlugin, dayGridPlugin, timeGridPlugin, iCalendarPlugin],
    initialView: initialView,
    firstDay: 1,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,dayGridDay'
    },
    nowIndicator: true,
    slotDuration: '01:00:00',
    contentHeight: contentHeight,
    eventSources: events
  })

  calendar.render()
}

// event listeners

let source_input = document.getElementById("source-input");
let source_list = document.getElementById("source-list");
let add_button = document.getElementById("source-add");
add_button.addEventListener("click", () => {
  let input_text = source_input.value;
  if (input_text && !localStorage.getItem(input_text)) {
    localStorage.setItem(input_text, "on");
    source_list.appendChild(buildCard(input_text));
    source_input.value = "";
  }
});

let share_button = document.getElementById("share-button");
let share_button_tooltip = share_button.firstElementChild;
let share_output = document.getElementById("share-output");
share_button.addEventListener("click", () => {
  const encoded = encodeSources();
  share_output.textContent = encoded;

  navigator.clipboard.writeText(encoded);
  share_button_tooltip.style.visibility = "visible";
  setTimeout(() => { share_button_tooltip.style.visibility = "hidden"; }, 1000)
})

// app init

decodeSources();

for (let source of getSources()) {
  source_list.appendChild(buildCard(source));
}

drawCalendar()