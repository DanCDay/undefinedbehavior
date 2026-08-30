---
title: "Chapter 0 Introduction / Getting Started"
date: 2026-08-30T15:43:52+01:00
draft: false
lesson: ""            # e.g. "1.6" — the learncpp.com lesson number, leave blank if not applicable
tags: ["basics"]               # e.g. ["basics", "cherno"]
resources:             # what you were following along with
  - "learncpp.com §0"
---

## Setup

Here we go, arguably the most difficult part of the whole process is actually jumping in and getting started, I followed the setup recommendations in this chapter and
it took me a couple of hours to read through this chapter and get everything set up, I faced a few speed bumps along the way but that's very likely down to the fact that
I'm using Linux and CLion / VSCode instead of the recommended Code::Blocks.

For those that are curious, here is my system information:

### Desktop
```
Software

OS = Fedora 44
DE = KDE Plasma Wayland
IDE = CLion / VSCode
Notes = Obsidian

Hardware

Processor = AMD Ryzen 9 5900X
Memory = 64 GiB RAM
GPU = AMD Radeon RX 7800 XT
```

### Laptop
```
Software

OS = Fedora 44
DE = KDE Plasma Wayland
IDE = CLion / VSCode
Notes = Obsidian

Hardware

Processor = AMD Ryzen 7 260 w/ Radeon 780M Graphics
Memory = 24 GiB RAM
GPU = NVIDIA GeForce RTX 5060 Laptop
```

Whilst following the setup steps in Lesson 0.10, 0.11, and 0.12, I created the rules for CMake which will restrict the error messages and some of the more 'flexible' compilation error / warning outputs
to be more concise and practical for learning purposes and it looks to be working as expected so far, for me in VSCode, my CMakeLists.txt looks like this.

```cmake
cmake_minimum_required(VERSION 3.27)

project(LearnCpp
    VERSION 1.0
    LANGUAGES CXX
)

add_executable(LearnCpp
    src/main.cpp
)

target_compile_features(LearnCpp PRIVATE cxx_std_23)

target_compile_options(LearnCpp PRIVATE
    -Wall
    -Weffc++
    -Wextra
    -Wconversion
    -Wsign-conversion
    -Werror
    -pedantic-errors
)

```

The `add_executable()` line is part of a set up for new projects, I was looking for a workaround for CMake and all of my settings to get automatically implemented when creating a new project. With the help of AI, I wrote a small bash script to scaffold new projects automatically, including CMakeLists.txt, presets, VS Code settings, the lot. You can find it in my [learncpp repo](https://github.com/DanCDay/learncpp/blob/main/scripts/newcpp) if you think you may need something similar.

Now all I need to do is open my terminal and enter `newcpp PROJECTNAME` and it all gets set up for me.

## Compiler, Linker, and Libraries

This section I found particularly interesting, for the longest time I've been curious how the compiler goes about compiling source code files into executable programs,
I was surprised to learn that the compiler creates an object file for each `.cpp` file in the project, these object files are the C++ code translated into machine language
instructions.

But in my head that didn't explain how the program knows how and when to access the multiple different files in the project, enter the linker.

This is where it suddenly clicked to me that the compiler is simply that, it compiles the code... the linker is the one that combines all of the object files and produces
the output file, the executable. Mind blown, so simple but I'd never thought of it, I thought the compiler did all of the work.


## Summary

This chapter was really in-depth on how to setup your development environment, I would definitely recommend following it closely to get the best out of the following lessons.
