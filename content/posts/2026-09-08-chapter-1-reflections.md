---
title: "Chapter 1 Reflections, C++ Basics"
date: 2026-09-08T09:59:41+01:00
summary: "My thoughts on the rest of Chapter 1 in one post, starting with comments."
draft: true
lesson: ""            # e.g. "1.6" — the learncpp.com lesson number, leave blank if not applicable
chapter: "1"
tags: ["basics"]               # e.g. ["basics", "journal"]
resources:             # what you were following along with
  - "learncpp.com §1.0"
---

With everything learned in lesson 1 of Chapter 1, I felt it deserved it's own post, for the rest of Chapter 1, I'll combine my thoughts in to this one post

### Comments

This lesson was pretty straight forward, it was useful to see how different types of comment could be used for different purposes, I think the most handy thing I learned
was that you can highlight a block of code and use `CTRL + /` to comment out the whole block. Life changer!

```cpp
std::cout << "Hello world!"; // This is a single line comment, everything from here to the end of the line is ignored
```

```cpp
/* This is a multi-line comment.
   This line will be ignored.
   So will this one. */
```

Something mentioned in this section is that it can get confusing if you try and block comment when you've got multi line comments within that block you wan't to comment, something
to keep an eye on I suppose!

It was interesting to see what constitutes good and bad comments, and similarly good and bad formatting of the comments.


### Introduction to objects and variables

