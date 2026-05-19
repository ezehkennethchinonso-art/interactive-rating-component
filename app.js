"use strict";

const n1btn = document.getElementById("n1");
const n2btn = document.getElementById("n2");
const n3btn = document.getElementById("n3");
const n4btn = document.getElementById("n4");
const n5btn = document.getElementById("n5");
const submit = document.getElementById("n6");
const text = document.getElementById("text");
const tt = document.getElementById("tt");
const ta = document.getElementById("te");

console.log(n1btn, n2btn, n3btn, n4btn, n5btn);

const r = "you selected 1 out of 5";
const t = "you selected 2 out of 5";
const o = "you selected 3 out of 5";
const p = "you selected 4 out of 5";
const u = "you selected 4 out of 5";

function fun(e) {
  const btn = e.target.textContent.trim();

  if (btn === "1") {
    n1btn.style.backgroundColor = "white";
    text.textContent = r;
  }

  if (btn === "2") {
    n2btn.style.backgroundColor = "white";
    text.textContent = t;
  }

  if (btn === "3") {
    n3btn.style.backgroundColor = "white";
    text.textContent = o;
  }

  if (btn === "4") {
    n4btn.style.backgroundColor = "white";
    text.textContent = p;
  }

  if (btn === "5") {
    n5btn.style.backgroundColor = "white";
    text.textContent = u;
  }

  console.log(btn);

  console.log(e);
}

function lob() {
  const ter = (submit.style.backgroundColor = "white");

  const v = (tt.style.display = "flex");

  const a = (ta.style.display = "none");
}

n1btn.addEventListener("click", fun);
n2btn.addEventListener("click", fun);
n3btn.addEventListener("click", fun);
n4btn.addEventListener("click", fun);
n5btn.addEventListener("click", fun);

submit.addEventListener("click", lob);
