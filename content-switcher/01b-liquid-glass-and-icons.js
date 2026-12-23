// ─── 01b Kubai 双色面性图标与 Liquid Glass 边缘折射透镜辅助 ─────────────────────
// 图标来源：kubai-icons styles/duotone。每个图标单独配色，浅色主体为主色 40% 叠在白色上，见 content.js 的 --ys-ico-*。
// Copyright (c) 2026 Kubai087. Licensed under the Kubai Icons License.
const YS_KUBAI_DUOTONE = {"search":{"svg":"<svg data-ys-motion=\"search\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-search-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M1 6.75A5.75 5.75 0 1 1 12.5 6.75A5.75 5.75 0 1 1 1 6.75Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g></mask></defs><g data-l=\"all\"><g mask=\"url(#ys-d-search-gap1)\"><g data-l=\"0\"><path d=\"M10.379 10.379C10.867 9.891 11.658 9.891 12.146 10.379L14.621 12.854C15.109 13.342 15.109 14.133 14.621 14.621L14.621 14.621C14.133 15.109 13.342 15.109 12.854 14.621L10.379 12.146C9.891 11.658 9.891 10.867 10.379 10.379Z\" fill=\"var(--ys-ico-search)\"/></g></g><g data-l=\"1\"><path d=\"M1 6.75A5.75 5.75 0 1 1 12.5 6.75A5.75 5.75 0 1 1 1 6.75Z\" fill=\"var(--ys-ico-search-soft)\"/></g><g data-l=\"2\"><path d=\"M4 7A3 3 0 0 1 7 4\" fill=\"none\" stroke=\"var(--ys-ico-search)\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"moves":{"all":{"x":[-0.75,0.75,-0.4,0],"y":[0.75,-0.75,0.4,0]}}}},"sparkles":{"svg":"<svg data-ys-motion=\"sparkles\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M6.041 5.101A0.75 0.75 0 0 1 7.519 5.101A2.917 2.917 0 0 0 10.899 8.481A0.75 0.75 0 0 1 10.899 9.959A2.917 2.917 0 0 0 7.519 13.339A0.75 0.75 0 0 1 6.041 13.339A2.917 2.917 0 0 0 2.661 9.959A0.75 0.75 0 0 1 2.661 8.481A2.917 2.917 0 0 0 6.041 5.101Z\" fill=\"var(--ys-ico-sparkles-soft)\"/></g><g data-l=\"1\"><path d=\"M11.25 2.483A0.5 0.5 0 0 1 12.25 2.483A1.313 1.313 0 0 0 13.517 3.75A0.5 0.5 0 0 1 13.517 4.75A1.313 1.313 0 0 0 12.25 6.017A0.5 0.5 0 0 1 11.25 6.017A1.313 1.313 0 0 0 9.983 4.75A0.5 0.5 0 0 1 9.983 3.75A1.313 1.313 0 0 0 11.25 2.483Z\" fill=\"var(--ys-ico-sparkles)\"/></g></g></g></svg>","fx":{"moves":{"0":{"s":[0.75,1.06,1],"o":[6.78,9.22]},"1":{"s":[1,0.4,1.15,1],"r":[0,0,90,90],"o":[11.75,4.25]}}}},"undo-2":{"svg":"<svg data-ys-motion=\"undo-2\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M5 13H8.625A4.375 4.375 0 0 0 8.625 4.25H5.5\" fill=\"none\" stroke=\"var(--ys-ico-undo-2-soft)\" stroke-width=\"1.846\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g><g data-l=\"1\"><path d=\"M2.892 3.084C3.738 2.327 4.316 1.81 4.908 2.074C5.5 2.339 5.5 3.115 5.5 4.25L5.5 4.25C5.5 5.385 5.5 6.161 4.908 6.426C4.316 6.69 3.738 6.173 2.892 5.416L2.892 5.416C2.47 5.038 2.089 4.697 2.089 4.25C2.089 3.803 2.47 3.462 2.892 3.084Z\" fill=\"var(--ys-ico-undo-2)\"/></g></g></g></svg>","fx":{"moves":{"0":{"w":[0,1,1]},"1":{"a":[0,0,1],"s":[0.4,0.4,1],"o":[5.5,4.25]}}}},"settings":{"svg":"<svg data-ys-motion=\"settings\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M2.75 8A5.25 5.25 0 1 1 13.25 8A5.25 5.25 0 1 1 2.75 8ZM12.2 8C12.2 7.493 12.2 7.139 12.42 6.92C12.639 6.7 12.993 6.7 13.5 6.7L13.7 6.7C14.207 6.7 14.561 6.7 14.78 6.92C15 7.139 15 7.493 15 8L15 8C15 8.507 15 8.861 14.78 9.08C14.561 9.3 14.207 9.3 13.7 9.3L13.5 9.3C12.993 9.3 12.639 9.3 12.42 9.08C12.2 8.861 12.2 8.507 12.2 8ZM10.97 10.97C11.329 10.611 11.578 10.361 11.889 10.361C12.2 10.361 12.45 10.611 12.808 10.97L12.95 11.111C13.308 11.47 13.558 11.72 13.558 12.031C13.558 12.341 13.308 12.591 12.95 12.95L12.95 12.95C12.591 13.308 12.341 13.558 12.031 13.558C11.72 13.558 11.47 13.308 11.111 12.95L10.97 12.808C10.611 12.45 10.361 12.2 10.361 11.889C10.361 11.578 10.611 11.329 10.97 10.97ZM8 12.2C8.507 12.2 8.861 12.2 9.08 12.42C9.3 12.639 9.3 12.993 9.3 13.5L9.3 13.7C9.3 14.207 9.3 14.561 9.08 14.78C8.861 15 8.507 15 8 15L8 15C7.493 15 7.139 15 6.92 14.78C6.7 14.561 6.7 14.207 6.7 13.7L6.7 13.5C6.7 12.993 6.7 12.639 6.92 12.42C7.139 12.2 7.493 12.2 8 12.2ZM5.03 10.97C5.389 11.329 5.639 11.578 5.639 11.889C5.639 12.2 5.389 12.45 5.03 12.808L4.889 12.95C4.53 13.308 4.28 13.558 3.969 13.558C3.659 13.558 3.409 13.308 3.05 12.95L3.05 12.95C2.692 12.591 2.442 12.341 2.442 12.031C2.442 11.72 2.692 11.47 3.05 11.111L3.192 10.97C3.55 10.611 3.8 10.361 4.111 10.361C4.422 10.361 4.671 10.611 5.03 10.97ZM3.8 8C3.8 8.507 3.8 8.861 3.58 9.08C3.361 9.3 3.007 9.3 2.5 9.3L2.3 9.3C1.793 9.3 1.439 9.3 1.22 9.08C1 8.861 1 8.507 1 8L1 8C1 7.493 1 7.139 1.22 6.92C1.439 6.7 1.793 6.7 2.3 6.7L2.5 6.7C3.007 6.7 3.361 6.7 3.58 6.92C3.8 7.139 3.8 7.493 3.8 8ZM5.03 5.03C4.671 5.389 4.422 5.639 4.111 5.639C3.8 5.639 3.55 5.389 3.192 5.03L3.05 4.889C2.692 4.53 2.442 4.28 2.442 3.969C2.442 3.659 2.692 3.409 3.05 3.05L3.05 3.05C3.409 2.692 3.659 2.442 3.969 2.442C4.28 2.442 4.53 2.692 4.889 3.05L5.03 3.192C5.389 3.55 5.639 3.8 5.639 4.111C5.639 4.422 5.389 4.671 5.03 5.03ZM8 3.8C7.493 3.8 7.139 3.8 6.92 3.58C6.7 3.361 6.7 3.007 6.7 2.5L6.7 2.3C6.7 1.793 6.7 1.439 6.92 1.22C7.139 1 7.493 1 8 1L8 1C8.507 1 8.861 1 9.08 1.22C9.3 1.439 9.3 1.793 9.3 2.3L9.3 2.5C9.3 3.007 9.3 3.361 9.08 3.58C8.861 3.8 8.507 3.8 8 3.8ZM10.97 5.03C10.611 4.671 10.361 4.422 10.361 4.111C10.361 3.8 10.611 3.55 10.97 3.192L11.111 3.05C11.47 2.692 11.72 2.442 12.031 2.442C12.341 2.442 12.591 2.692 12.95 3.05L12.95 3.05C13.308 3.409 13.558 3.659 13.558 3.969C13.558 4.28 13.308 4.53 12.95 4.889L12.808 5.03C12.45 5.389 12.2 5.639 11.889 5.639C11.578 5.639 11.329 5.389 10.97 5.03Z\" fill=\"var(--ys-ico-settings-soft)\"/></g><g data-l=\"1\"><path d=\"M5.75 8A2.25 2.25 0 1 1 10.25 8A2.25 2.25 0 1 1 5.75 8Z\" fill=\"var(--ys-ico-settings)\"/></g></g></svg>","fx":{"moves":{"0":{"r":180}}}},"x":{"svg":"<svg data-ys-motion=\"x\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\" fill=\"var(--ys-ico-x-soft)\"/></g><g data-l=\"1\"><path d=\"M5.75 5.75L10.25 10.25\" fill=\"none\" stroke=\"var(--ys-ico-x)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g><g data-l=\"2\"><path d=\"M10.25 5.75L5.75 10.25\" fill=\"none\" stroke=\"var(--ys-ico-x)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"moves":{"1":{"w":[0,1,1]},"2":{"w":[0,0,1]}}}},"pin":{"svg":"<svg data-ys-motion=\"pin\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-pin-gap0\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"0\"><path d=\"M5.331 10.619L2.739 13.211\" fill=\"none\" stroke=\"#000\" stroke-width=\"3.231\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></mask><mask id=\"ys-d-pin-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M9.765 2.398C10.046 2.118 10.296 1.868 10.607 1.868C10.918 1.868 11.168 2.118 11.448 2.398L13.552 4.502C13.832 4.782 14.082 5.032 14.082 5.343C14.082 5.654 13.832 5.904 13.552 6.184L13.551 6.185C13.271 6.465 13.021 6.715 12.71 6.715C12.399 6.715 12.149 6.465 11.869 6.185L11.869 6.185L9.345 8.709L10.186 9.551C10.467 9.832 10.717 10.081 10.717 10.392C10.717 10.703 10.467 10.952 10.186 11.233L10.186 11.233C9.906 11.514 9.656 11.764 9.345 11.764C9.034 11.764 8.784 11.514 8.503 11.233L4.717 7.447C4.436 7.166 4.186 6.916 4.186 6.605C4.186 6.294 4.436 6.044 4.717 5.764L4.717 5.764C4.998 5.483 5.247 5.233 5.558 5.233C5.869 5.233 6.118 5.483 6.399 5.764L7.241 6.605L9.765 4.081L9.765 4.081C9.485 3.801 9.235 3.551 9.235 3.24C9.235 2.929 9.485 2.679 9.765 2.399Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.846\" stroke-linejoin=\"round\"/></g></mask></defs><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g mask=\"url(#ys-d-pin-gap1)\"><g data-l=\"0\"><path d=\"M5.331 10.619L2.739 13.211\" fill=\"none\" stroke=\"var(--ys-ico-pin)\" stroke-width=\"1.385\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g><g data-l=\"1\"><path d=\"M9.765 2.398C10.046 2.118 10.296 1.868 10.607 1.868C10.918 1.868 11.168 2.118 11.448 2.398L13.552 4.502C13.832 4.782 14.082 5.032 14.082 5.343C14.082 5.654 13.832 5.904 13.552 6.184L13.551 6.185C13.271 6.465 13.021 6.715 12.71 6.715C12.399 6.715 12.149 6.465 11.869 6.185L11.869 6.185L9.345 8.709L10.186 9.551C10.467 9.832 10.717 10.081 10.717 10.392C10.717 10.703 10.467 10.952 10.186 11.233L10.186 11.233C9.906 11.514 9.656 11.764 9.345 11.764C9.034 11.764 8.784 11.514 8.503 11.233L4.717 7.447C4.436 7.166 4.186 6.916 4.186 6.605C4.186 6.294 4.436 6.044 4.717 5.764L4.717 5.764C4.998 5.483 5.247 5.233 5.558 5.233C5.869 5.233 6.118 5.483 6.399 5.764L7.241 6.605L9.765 4.081L9.765 4.081C9.485 3.801 9.235 3.551 9.235 3.24C9.235 2.929 9.485 2.679 9.765 2.399Z\" fill=\"var(--ys-ico-pin-soft)\"/></g></g></g></svg>","fx":{"moves":{"1":{"x":[-1,-0.6],"y":[1,0.6]}}}},"puzzle":{"svg":"<svg data-ys-motion=\"puzzle\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><clipPath id=\"ys-d-puzzle-clip0\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M0 0H8V6.677A2 2 0 1 1 8 9.323V16H0Z\"/></clipPath><mask id=\"ys-d-puzzle-cut0\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><path d=\"M8 0V6.677A2 2 0 1 1 8 9.323V16\" fill=\"none\" stroke=\"#000\" stroke-width=\"0.923\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></mask><clipPath id=\"ys-d-puzzle-clip1\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M8 0H16V16H8V9.323A2 2 0 1 0 8 6.677Z\"/></clipPath><mask id=\"ys-d-puzzle-cut1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><path d=\"M8 0V6.677A2 2 0 1 1 8 9.323V16\" fill=\"none\" stroke=\"#000\" stroke-width=\"0.923\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></mask></defs><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g data-l=\"0\"><g mask=\"url(#ys-d-puzzle-cut0)\"><g clip-path=\"url(#ys-d-puzzle-clip0)\"><path d=\"M2 6.5C2 4.643 2 3.464 2.732 2.732C3.464 2 4.643 2 6.5 2L9.5 2C11.357 2 12.536 2 13.268 2.732C14 3.464 14 4.643 14 6.5L14 9.5C14 11.357 14 12.536 13.268 13.268C12.536 14 11.357 14 9.5 14L6.5 14C4.643 14 3.464 14 2.732 13.268C2 12.536 2 11.357 2 9.5Z\" fill=\"var(--ys-ico-puzzle-soft)\"/></g></g></g><g data-l=\"1\"><g mask=\"url(#ys-d-puzzle-cut1)\"><g clip-path=\"url(#ys-d-puzzle-clip1)\"><path d=\"M2 6.5C2 4.643 2 3.464 2.732 2.732C3.464 2 4.643 2 6.5 2L9.5 2C11.357 2 12.536 2 13.268 2.732C14 3.464 14 4.643 14 6.5L14 9.5C14 11.357 14 12.536 13.268 13.268C12.536 14 11.357 14 9.5 14L6.5 14C4.643 14 3.464 14 2.732 13.268C2 12.536 2 11.357 2 9.5Z\" fill=\"var(--ys-ico-puzzle)\"/></g></g></g></g></g></svg>","fx":{"moves":{"1":{"x":[1,1,-0.2,0]}}}},"globe":{"svg":"<svg data-ys-motion=\"globe\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><clipPath id=\"ys-d-globe-clip1\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\"/></clipPath><clipPath id=\"ys-d-globe-clip2\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\"/></clipPath></defs><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\" fill=\"var(--ys-ico-globe-soft)\"/></g><g data-l=\"1\"><g clip-path=\"url(#ys-d-globe-clip1)\"><path d=\"M8 1.625A3 6.375 0 0 1 8 14.375A3 6.375 0 0 1 8 1.625Z\" fill=\"none\" stroke=\"var(--ys-ico-globe)\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g><g data-l=\"2\"><g clip-path=\"url(#ys-d-globe-clip2)\"><path d=\"M1.625 8H14.375\" fill=\"none\" stroke=\"var(--ys-ico-globe)\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></g></svg>","fx":{"moves":{"1":{"sx":[-1,1]}}}},"moon":{"svg":"<svg data-ys-motion=\"moon\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M6.921 1.084A7 7 0 1 0 14.916 9.079A0.5 0.5 0 0 0 14.07 8.648A4.75 4.75 0 0 1 7.352 1.93A0.5 0.5 0 0 0 6.921 1.084Z\" fill=\"var(--ys-ico-moon-soft)\"/></g><g data-l=\"1\"><path d=\"M3.75 9.5A4.5 4.5 0 0 0 6.5 12.25\" fill=\"none\" stroke=\"var(--ys-ico-moon)\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"moves":{"all":{"y":[0.75,-0.5,0],"a":[0.3,1,1]}}}},"keyboard":{"svg":"<svg data-ys-motion=\"keyboard\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 7C1 5.143 1 3.964 1.732 3.232C2.464 2.5 3.643 2.5 5.5 2.5L10.5 2.5C12.357 2.5 13.536 2.5 14.268 3.232C15 3.964 15 5.143 15 7L15 9C15 10.857 15 12.036 14.268 12.768C13.536 13.5 12.357 13.5 10.5 13.5L5.5 13.5C3.643 13.5 2.464 13.5 1.732 12.768C1 12.036 1 10.857 1 9Z\" fill=\"var(--ys-ico-keyboard-soft)\"/></g><g data-l=\"1\"><path d=\"M3.25 5.5A0.75 0.75 0 1 1 4.75 5.5A0.75 0.75 0 1 1 3.25 5.5ZM5.917 5.5A0.75 0.75 0 1 1 7.417 5.5A0.75 0.75 0 1 1 5.917 5.5ZM8.583 5.5A0.75 0.75 0 1 1 10.083 5.5A0.75 0.75 0 1 1 8.583 5.5ZM11.25 5.5A0.75 0.75 0 1 1 12.75 5.5A0.75 0.75 0 1 1 11.25 5.5Z\" fill=\"var(--ys-ico-keyboard)\"/></g><g data-l=\"2\"><path d=\"M3.25 8A0.75 0.75 0 1 1 4.75 8A0.75 0.75 0 1 1 3.25 8ZM5.917 8A0.75 0.75 0 1 1 7.417 8A0.75 0.75 0 1 1 5.917 8ZM8.583 8A0.75 0.75 0 1 1 10.083 8A0.75 0.75 0 1 1 8.583 8ZM11.25 8A0.75 0.75 0 1 1 12.75 8A0.75 0.75 0 1 1 11.25 8Z\" fill=\"var(--ys-ico-keyboard)\"/></g><g data-l=\"3\"><path d=\"M5.5 10.5C5.5 10.155 5.78 9.875 6.125 9.875L9.875 9.875C10.22 9.875 10.5 10.155 10.5 10.5L10.5 10.5C10.5 10.845 10.22 11.125 9.875 11.125L6.125 11.125C5.78 11.125 5.5 10.845 5.5 10.5Z\" fill=\"var(--ys-ico-keyboard)\"/></g></g></svg>","fx":{"moves":{"1":{"y":[0.5,0,0,0]},"2":{"y":[0,0.5,0,0]},"3":{"y":[0,0,0.5,0]}}}},"sliders":{"svg":"<svg data-ys-motion=\"sliders\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-sliders-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M7 4.5A2.5 2.5 0 1 1 12 4.5A2.5 2.5 0 1 1 7 4.5Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g></mask><mask id=\"ys-d-sliders-gap2\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"2\"><path d=\"M4 11.5A2.5 2.5 0 1 1 9 11.5A2.5 2.5 0 1 1 4 11.5Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g></mask></defs><g data-l=\"all\"><g mask=\"url(#ys-d-sliders-gap2)\"><g mask=\"url(#ys-d-sliders-gap1)\"><g data-l=\"0\"><path d=\"M1 4.5C1 4.086 1.336 3.75 1.75 3.75L14.25 3.75C14.664 3.75 15 4.086 15 4.5L15 4.5C15 4.914 14.664 5.25 14.25 5.25L1.75 5.25C1.336 5.25 1 4.914 1 4.5ZM1 11.5C1 11.086 1.336 10.75 1.75 10.75L14.25 10.75C14.664 10.75 15 11.086 15 11.5L15 11.5C15 11.914 14.664 12.25 14.25 12.25L1.75 12.25C1.336 12.25 1 11.914 1 11.5Z\" fill=\"var(--ys-ico-sliders)\"/></g></g></g><g mask=\"url(#ys-d-sliders-gap2)\"><g data-l=\"1\"><path d=\"M7 4.5A2.5 2.5 0 1 1 12 4.5A2.5 2.5 0 1 1 7 4.5Z\" fill=\"var(--ys-ico-sliders-soft)\"/></g></g><g data-l=\"2\"><path d=\"M4 11.5A2.5 2.5 0 1 1 9 11.5A2.5 2.5 0 1 1 4 11.5Z\" fill=\"var(--ys-ico-sliders-soft)\"/></g></g></svg>","fx":{"moves":{"1":{"x":-3},"2":{"x":3}}}},"key-round":{"svg":"<svg data-ys-motion=\"key-round\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-key-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M2.25 8A2.75 2.75 0 1 1 7.75 8A2.75 2.75 0 1 1 2.25 8Z\" fill=\"none\" stroke=\"#000\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></mask></defs><g data-l=\"all\"><g mask=\"url(#ys-d-key-gap1)\"><g data-l=\"0\"><path d=\"M7.5 6.75L13.2 6.75C13.943 6.75 14.414 6.75 14.707 7.043C15 7.336 15 7.807 15 8.55L15 11.25C15 11.472 15 11.707 14.854 11.854C14.707 12 14.472 12 14.25 12L14.25 12C14.028 12 13.793 12 13.646 11.854C13.5 11.707 13.5 11.472 13.5 11.25L13.5 9.25L12.5 9.25L12.5 11.25C12.5 11.472 12.5 11.707 12.354 11.854C12.207 12 11.972 12 11.75 12L11.75 12C11.528 12 11.293 12 11.146 11.854C11 11.707 11 11.472 11 11.25L11 9.25L7.5 9.25Z\" fill=\"var(--ys-ico-key-round)\"/></g></g><g data-l=\"1\"><path d=\"M2.25 8A2.75 2.75 0 1 1 7.75 8A2.75 2.75 0 1 1 2.25 8Z\" fill=\"none\" stroke=\"var(--ys-ico-key-round-soft)\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"moves":{"all":{"x":[0.75,0.75,0.75],"sy":[1,0.35,1]}}}},"book-open":{"svg":"<svg data-ys-motion=\"book-open\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 7.4C1 5.171 1 3.757 1.879 2.879C2.757 2 4.171 2 6.4 2L7.5 2L7.5 14L6.4 14C4.171 14 2.757 14 1.879 13.121C1 12.243 1 10.829 1 8.6Z\" fill=\"var(--ys-ico-book-open-soft)\"/></g><g data-l=\"1\"><path d=\"M8.5 2L9.6 2C11.829 2 13.243 2 14.121 2.879C15 3.757 15 5.171 15 7.4L15 8.6C15 10.829 15 12.243 14.121 13.121C13.243 14 11.829 14 9.6 14L8.5 14Z\" fill=\"var(--ys-ico-book-open-soft)\"/></g><g data-l=\"2\"><path d=\"M3 6.625C3 6.28 3.28 6 3.625 6L4.875 6C5.22 6 5.5 6.28 5.5 6.625L5.5 6.625C5.5 6.97 5.22 7.25 4.875 7.25L3.625 7.25C3.28 7.25 3 6.97 3 6.625ZM3 9.375C3 9.03 3.28 8.75 3.625 8.75L4.875 8.75C5.22 8.75 5.5 9.03 5.5 9.375L5.5 9.375C5.5 9.72 5.22 10 4.875 10L3.625 10C3.28 10 3 9.72 3 9.375Z\" fill=\"var(--ys-ico-book-open)\"/></g><g data-l=\"3\"><path d=\"M10.5 6.625C10.5 6.28 10.78 6 11.125 6L12.375 6C12.72 6 13 6.28 13 6.625L13 6.625C13 6.97 12.72 7.25 12.375 7.25L11.125 7.25C10.78 7.25 10.5 6.97 10.5 6.625ZM10.5 9.375C10.5 9.03 10.78 8.75 11.125 8.75L12.375 8.75C12.72 8.75 13 9.03 13 9.375L13 9.375C13 9.72 12.72 10 12.375 10L11.125 10C10.78 10 10.5 9.72 10.5 9.375Z\" fill=\"var(--ys-ico-book-open)\"/></g><g data-l=\"c0\"><path d=\"M8.5 2L9.6 2C11.829 2 13.243 2 14.121 2.879C15 3.757 15 5.171 15 7.4L15 8.6C15 10.829 15 12.243 14.121 13.121C13.243 14 11.829 14 9.6 14L8.5 14Z\" fill=\"var(--ys-ico-book-open-soft)\"/></g><g data-l=\"c1\"><path d=\"M10.5 6.625C10.5 6.28 10.78 6 11.125 6L12.375 6C12.72 6 13 6.28 13 6.625L13 6.625C13 6.97 12.72 7.25 12.375 7.25L11.125 7.25C10.78 7.25 10.5 6.97 10.5 6.625ZM10.5 9.375C10.5 9.03 10.78 8.75 11.125 8.75L12.375 8.75C12.72 8.75 13 9.03 13 9.375L13 9.375C13 9.72 12.72 10 12.375 10L11.125 10C10.78 10 10.5 9.72 10.5 9.375Z\" fill=\"var(--ys-ico-book-open)\"/></g></g></svg>","fx":{"moves":{"c0":{"sx":[-1,-1]},"c1":{"sx":[-1,-1]}}}},"thumbs-up":{"svg":"<svg data-ys-motion=\"thumbs-up\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M7.193 1.991C7.526 1.315 7.689 0.984 8 0.984C8.311 0.984 8.474 1.315 8.807 1.991L10.191 4.798C10.274 4.966 10.333 5.086 10.428 5.158C10.524 5.229 10.655 5.253 10.84 5.286L13.871 5.825C14.541 5.944 14.884 6.005 14.979 6.287C15.073 6.568 14.836 6.824 14.373 7.323L12.162 9.707C12.042 9.837 11.956 9.929 11.922 10.037C11.888 10.145 11.906 10.27 11.931 10.445L12.387 13.694C12.488 14.413 12.539 14.771 12.289 14.947C12.038 15.122 11.719 14.954 11.077 14.616L8.419 13.217C8.246 13.126 8.124 13.061 8 13.061C7.876 13.061 7.754 13.126 7.581 13.217L4.923 14.616C4.281 14.954 3.962 15.122 3.711 14.947C3.461 14.771 3.512 14.413 3.613 13.694L4.069 10.445C4.094 10.27 4.112 10.145 4.078 10.037C4.044 9.929 3.958 9.837 3.838 9.707L1.627 7.323C1.164 6.824 0.927 6.568 1.021 6.287C1.116 6.005 1.459 5.944 2.129 5.825L5.16 5.286C5.345 5.253 5.476 5.229 5.572 5.158C5.667 5.086 5.726 4.966 5.809 4.798Z\" fill=\"var(--ys-ico-thumbs-up-soft)\"/></g><g data-l=\"1\"><path d=\"M7.192 6.639C7.525 5.957 7.688 5.625 8 5.625C8.312 5.625 8.475 5.957 8.808 6.639L8.856 6.737C8.94 6.907 8.999 7.028 9.095 7.1C9.191 7.172 9.323 7.195 9.51 7.228L9.692 7.26C10.368 7.378 10.713 7.438 10.808 7.721C10.902 8.003 10.663 8.259 10.195 8.761L10.006 8.963C9.885 9.093 9.798 9.186 9.764 9.294C9.73 9.403 9.748 9.529 9.773 9.705L9.806 9.933C9.91 10.657 9.961 11.016 9.71 11.192C9.459 11.369 9.139 11.198 8.493 10.856L8.422 10.818C8.248 10.726 8.124 10.66 8 10.66C7.876 10.66 7.752 10.726 7.578 10.818L7.507 10.856C6.861 11.198 6.541 11.369 6.29 11.192C6.039 11.016 6.09 10.657 6.194 9.933L6.227 9.705C6.252 9.529 6.27 9.403 6.236 9.294C6.202 9.186 6.115 9.093 5.994 8.963L5.805 8.761C5.337 8.259 5.098 8.003 5.192 7.721C5.287 7.438 5.632 7.378 6.308 7.26L6.49 7.228C6.677 7.195 6.809 7.172 6.905 7.1C7.001 7.028 7.06 6.907 7.144 6.737Z\" fill=\"var(--ys-ico-thumbs-up)\"/></g></g></svg>","fx":{"moves":{"1":{"s":[1,0.3,1.2,1],"o":[8,8.69]},"all":{"sx":[-1,1,1],"o":[8,8.69]}}}},"eye":{"svg":"<svg data-ys-motion=\"eye\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1.055 7.633A7.265 7.265 0 0 1 14.945 7.633A1.25 1.25 0 0 1 14.945 8.367A7.265 7.265 0 0 1 1.055 8.367A1.25 1.25 0 0 1 1.055 7.633Z\" fill=\"var(--ys-ico-eye-soft)\"/></g><g data-l=\"1\"><path d=\"M5 8A3 3 0 1 1 11 8A3 3 0 1 1 5 8Z\" fill=\"var(--ys-ico-eye)\"/></g></g></svg>","fx":{"say":"眨眼，再左右看看","moves":{"1":{"x":[0,1.75,-1.75,0]},"all":{"sy":[0.08,1]}}}},"eye-off":{"svg":"<svg data-ys-motion=\"eye-off\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-eye-off-i-gap2\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"2\"><path d=\"M3.25 3.25L12.75 12.75\" fill=\"none\" stroke=\"#000\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></mask></defs><g data-l=\"all\"><g mask=\"url(#ys-d-eye-off-i-gap2)\"><g data-l=\"0\"><path d=\"M1.055 7.633A7.265 7.265 0 0 1 14.945 7.633A1.25 1.25 0 0 1 14.945 8.367A7.265 7.265 0 0 1 1.055 8.367A1.25 1.25 0 0 1 1.055 7.633Z\" fill=\"var(--ys-ico-eye-off-soft)\"/></g></g><g mask=\"url(#ys-d-eye-off-i-gap2)\"><g data-l=\"1\"><path d=\"M5 8A3 3 0 1 1 11 8A3 3 0 1 1 5 8Z\" fill=\"var(--ys-ico-eye-off)\"/></g></g><g data-l=\"2\"><path d=\"M3.25 3.25L12.75 12.75\" fill=\"none\" stroke=\"var(--ys-ico-eye-off)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"say":"斜线重新划过","moves":{"2":{"w":[0,1]}}}},"mouse-pointer-click":{"svg":"<svg data-ys-motion=\"mouse-pointer-click\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M7.047 9.397C6.367 7.747 6.061 7.004 6.532 6.532C7.004 6.061 7.747 6.367 9.397 7.047L12.183 8.195C13.49 8.734 14.063 8.97 14.055 9.48C14.047 9.991 13.468 10.209 12.145 10.707L11.482 10.956C11.324 11.016 11.211 11.058 11.135 11.135C11.058 11.211 11.016 11.324 10.956 11.482L10.707 12.145C10.209 13.468 9.991 14.047 9.48 14.055C8.97 14.063 8.734 13.49 8.195 12.183Z\" fill=\"var(--ys-ico-mouse-pointer-click-soft)\"/></g><g data-l=\"1\"><path d=\"M2.6 5.8A3.2 3.2 0 0 1 5.8 2.6\" fill=\"none\" stroke=\"var(--ys-ico-mouse-pointer-click)\" stroke-width=\"1.154\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></g></svg>","fx":{"say":"按下鼠标，指针一沉，点击处的波纹向外扩开","moves":{"0":{"s":[0.88,1],"o":[5.4,5.4]},"1":{"s":[0.4,1],"a":[0,1],"o":[5.8,5.8]}}}},"folders":{"svg":"<svg data-ys-motion=\"folders\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-folders-i-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M1 7.85C1 7.293 1 6.939 1.22 6.72C1.439 6.5 1.793 6.5 2.35 6.5L3.65 6.5C4.207 6.5 4.561 6.5 4.78 6.72C5 6.939 5 7.293 5 7.85L5 8L7.5 8C8.386 8 9.328 8 9.914 8.586C10.5 9.172 10.5 10.114 10.5 11L10.5 11C10.5 11.886 10.5 12.828 9.914 13.414C9.328 14 8.386 14 7.5 14L4.6 14C3.114 14 2.172 14 1.586 13.414C1 12.828 1 11.886 1 10.4Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g></mask></defs><g data-l=\"all\"><g mask=\"url(#ys-d-folders-i-gap1)\"><g data-l=\"0\"><path d=\"M5 3.35C5 2.793 5 2.439 5.22 2.22C5.439 2 5.793 2 6.35 2L8.15 2C8.707 2 9.061 2 9.28 2.22C9.5 2.439 9.5 2.793 9.5 3.35L9.5 3.5L11.5 3.5C12.886 3.5 13.828 3.5 14.414 4.086C15 4.672 15 5.614 15 7L15 7C15 8.386 15 9.328 14.414 9.914C13.828 10.5 12.886 10.5 11.5 10.5L8.6 10.5C7.114 10.5 6.172 10.5 5.586 9.914C5 9.328 5 8.386 5 6.9Z\" fill=\"var(--ys-ico-folders)\"/></g></g><g data-l=\"1\"><path d=\"M1 7.85C1 7.293 1 6.939 1.22 6.72C1.439 6.5 1.793 6.5 2.35 6.5L3.65 6.5C4.207 6.5 4.561 6.5 4.78 6.72C5 6.939 5 7.293 5 7.85L5 8L7.5 8C8.386 8 9.328 8 9.914 8.586C10.5 9.172 10.5 10.114 10.5 11L10.5 11C10.5 11.886 10.5 12.828 9.914 13.414C9.328 14 8.386 14 7.5 14L4.6 14C3.114 14 2.172 14 1.586 13.414C1 12.828 1 11.886 1 10.4Z\" fill=\"var(--ys-ico-folders-soft)\"/></g></g></svg>","fx":{"say":"两个文件夹错开","moves":{"0":{"x":0.5,"y":-0.5},"1":{"x":-0.5,"y":0.5}}}},"file":{"svg":"<svg data-ys-motion=\"file\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><clipPath id=\"ys-d-file-i-clip1\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M10 -1L16 -1L16 5L11.8 5C11.057 5 10.586 5 10.293 4.707C10 4.414 10 3.943 10 3.2Z\"/></clipPath></defs><g data-l=\"all\"><g data-l=\"0\"><path d=\"M2 4.6C2 3.114 2 2.172 2.586 1.586C3.172 1 4.114 1 5.6 1L9.254 1C9.562 1 9.785 1 9.968 1.076C10.152 1.152 10.31 1.31 10.527 1.527L13.473 4.473C13.69 4.69 13.848 4.848 13.924 5.032C14 5.215 14 5.438 14 5.746L14 11.4C14 12.886 14 13.828 13.414 14.414C12.828 15 11.886 15 10.4 15L5.6 15C4.114 15 3.172 15 2.586 14.414C2 13.828 2 12.886 2 11.4Z\" fill=\"var(--ys-ico-file-soft)\"/></g><g data-l=\"1\"><g clip-path=\"url(#ys-d-file-i-clip1)\"><path d=\"M2 4.6C2 3.114 2 2.172 2.586 1.586C3.172 1 4.114 1 5.6 1L9.254 1C9.562 1 9.785 1 9.968 1.076C10.152 1.152 10.31 1.31 10.527 1.527L13.473 4.473C13.69 4.69 13.848 4.848 13.924 5.032C14 5.215 14 5.438 14 5.746L14 11.4C14 12.886 14 13.828 13.414 14.414C12.828 15 11.886 15 10.4 15L5.6 15C4.114 15 3.172 15 2.586 14.414C2 13.828 2 12.886 2 11.4Z\" fill=\"var(--ys-ico-file)\"/></g></g></g></svg>","fx":{"say":"折角展开，又折回去","moves":{"1":{"s":[0,1],"o":[14,1]}}}},"download":{"svg":"<svg data-ys-motion=\"download\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-download-i-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M7.25 2.75C7.25 2.336 7.586 2 8 2L8 2C8.414 2 8.75 2.336 8.75 2.75L8.75 7.5L8.75 7.5C9.135 7.5 9.911 7.5 10.176 8.092C10.44 8.684 9.923 9.262 9.666 9.549L9.166 10.108C8.788 10.53 8.447 10.911 8 10.911C7.553 10.911 7.212 10.53 6.834 10.108L6.334 9.549C6.077 9.262 5.56 8.684 5.824 8.092C6.089 7.5 6.865 7.5 7.25 7.5L7.25 7.5Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.846\" stroke-linejoin=\"round\"/></g></mask></defs><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g mask=\"url(#ys-d-download-i-gap1)\"><g data-l=\"0\"><path d=\"M2 10.1C2 8.614 2 7.672 2.586 7.086C3.172 6.5 4.114 6.5 5.6 6.5L10.4 6.5C11.886 6.5 12.828 6.5 13.414 7.086C14 7.672 14 8.614 14 10.1L14 10.4C14 11.886 14 12.828 13.414 13.414C12.828 14 11.886 14 10.4 14L5.6 14C4.114 14 3.172 14 2.586 13.414C2 12.828 2 11.886 2 10.4Z\" fill=\"var(--ys-ico-download-soft)\"/></g></g><g data-l=\"1\"><path d=\"M7.25 2.75C7.25 2.336 7.586 2 8 2L8 2C8.414 2 8.75 2.336 8.75 2.75L8.75 7.5L8.75 7.5C9.135 7.5 9.911 7.5 10.176 8.092C10.44 8.684 9.923 9.262 9.666 9.549L9.166 10.108C8.788 10.53 8.447 10.911 8 10.911C7.553 10.911 7.212 10.53 6.834 10.108L6.334 9.549C6.077 9.262 5.56 8.684 5.824 8.092C6.089 7.5 6.865 7.5 7.25 7.5L7.25 7.5Z\" fill=\"var(--ys-ico-download)\"/></g></g></g></svg>","fx":{"say":"箭头从上往下长进盒子","moves":{"1":{"sy":[0,1],"o":[8,2]}}}},"wrench":{"svg":"<svg data-ys-motion=\"wrench\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><mask id=\"ys-d-wrench-i-gap1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><g data-l=\"1\"><path d=\"M8.005 4.995A3 3 0 1 1 14.005 4.995A3 3 0 1 1 8.005 4.995Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.846\" stroke-linejoin=\"round\"/></g></mask><mask id=\"ys-d-wrench-i-cut1\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\"/><path d=\"M11.005 4.995C10.566 4.556 10.566 3.843 11.005 3.404L12.596 1.813C13.035 1.374 13.748 1.374 14.187 1.813L14.187 1.813C14.626 2.252 14.626 2.965 14.187 3.404L12.596 4.995C12.157 5.434 11.444 5.434 11.005 4.995Z\" fill=\"#000\"/></mask></defs><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g mask=\"url(#ys-d-wrench-i-gap1)\"><g data-l=\"0\"><path d=\"M2.414 13.586C1.877 13.049 1.877 12.179 2.414 11.642L7.116 6.94C7.116 6.94 7.518 6.537 8.088 6.537C8.658 6.537 9.06 6.939 9.06 6.939L9.06 6.939C9.06 6.939 9.463 7.342 9.463 7.912C9.463 8.482 9.06 8.884 9.06 8.884L4.358 13.586C3.821 14.123 2.951 14.123 2.414 13.586Z\" fill=\"var(--ys-ico-wrench-soft)\"/></g></g><g data-l=\"1\"><g mask=\"url(#ys-d-wrench-i-cut1)\"><path d=\"M8.005 4.995A3 3 0 1 1 14.005 4.995A3 3 0 1 1 8.005 4.995Z\" fill=\"var(--ys-ico-wrench)\"/></g></g></g></g></svg>","fx":{"say":"扳手卡住螺母，顺时针拧一下","moves":{"all":{"r":[8,0],"o":[12.6,3.4]}}}},"circle-check":{"svg":"<svg data-ys-motion=\"circle-check\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\" fill=\"var(--ys-ico-circle-check-soft)\"/></g><g data-l=\"1\"><path d=\"M5.25 7.75L7.25 9.75L10.75 6.25\" fill=\"none\" stroke=\"var(--ys-ico-circle-check)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"say":"对勾重新写一遍","moves":{"1":{"w":[0,1]}}}},"triangle-alert":{"svg":"<svg data-ys-motion=\"triangle-alert\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M4.913 5.145C6.187 3.021 6.868 1.887 8 1.887C9.132 1.887 9.813 3.021 11.087 5.145L13.129 8.548C14.479 10.798 15.182 11.971 14.608 12.985C14.034 14 12.666 14 10.042 14L5.958 14C3.334 14 1.966 14 1.392 12.985C0.818 11.971 1.521 10.798 2.871 8.548Z\" fill=\"var(--ys-ico-triangle-alert-soft)\"/></g><g data-l=\"1\"><path d=\"M8 6V8.5\" fill=\"none\" stroke=\"var(--ys-ico-triangle-alert)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g><g data-l=\"2\"><path d=\"M6.875 11.375A1.125 1.125 0 1 1 9.125 11.375A1.125 1.125 0 1 1 6.875 11.375Z\" fill=\"var(--ys-ico-triangle-alert)\"/></g></g></svg>","fx":{"say":"感叹号左右摇晃示警","ms":800,"moves":{"1":{"r":[-18,14,-9,5,0],"o":[8,12.5]},"2":{"r":[-18,14,-9,5,0],"o":[8,12.5]}}}},"circle-help":{"svg":"<svg data-ys-motion=\"circle-help\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\" fill=\"var(--ys-ico-circle-help-soft)\"/></g><g data-l=\"1\"><path d=\"M6 6.375A2 2 0 0 1 10 6.375A1 1 0 0 1 9 7.375A1 1 0 0 0 8 8.375\" fill=\"none\" stroke=\"var(--ys-ico-circle-help)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g><g data-l=\"2\"><path d=\"M6.875 11.25A1.125 1.125 0 1 1 9.125 11.25A1.125 1.125 0 1 1 6.875 11.25Z\" fill=\"var(--ys-ico-circle-help)\"/></g></g></svg>","fx":{"say":"问号歪向一边再回正","moves":{"1":{"r":[-22,8,0],"o":[8,12.375]},"2":{"r":[-22,8,0],"o":[8,12.375]}}}},"wand":{"svg":"<svg data-ys-motion=\"wand\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><clipPath id=\"ys-d-wand-i-clip1\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M4.818 6.939L8.707 3.05L12.95 7.293L9.061 11.182Z\"/></clipPath></defs><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M2.273 13.728C2.273 13.728 1.87 13.325 1.87 12.755C1.87 12.185 2.273 11.783 2.273 11.783L7.23 6.826C7.767 6.289 8.637 6.289 9.174 6.826L9.174 6.826C9.711 7.363 9.711 8.233 9.174 8.77L4.217 13.727C4.217 13.727 3.815 14.13 3.245 14.13C2.675 14.13 2.273 13.728 2.273 13.728Z\" fill=\"var(--ys-ico-wand-soft)\"/></g><g data-l=\"1\"><g clip-path=\"url(#ys-d-wand-i-clip1)\"><path d=\"M2.273 13.728C2.273 13.728 1.87 13.325 1.87 12.755C1.87 12.185 2.273 11.783 2.273 11.783L7.23 6.826C7.767 6.289 8.637 6.289 9.174 6.826L9.174 6.826C9.711 7.363 9.711 8.233 9.174 8.77L4.217 13.727C4.217 13.727 3.815 14.13 3.245 14.13C2.675 14.13 2.273 13.728 2.273 13.728Z\" fill=\"var(--ys-ico-wand)\"/></g></g><g data-l=\"2\"><path d=\"M10.503 2.559A0.5 0.5 0 0 1 11.497 2.559A1.75 1.75 0 0 0 13.441 4.503A0.5 0.5 0 0 1 13.441 5.497A1.75 1.75 0 0 0 11.497 7.441A0.5 0.5 0 0 1 10.503 7.441A1.75 1.75 0 0 0 8.559 5.497A0.5 0.5 0 0 1 8.559 4.503A1.75 1.75 0 0 0 10.503 2.559Z\" fill=\"var(--ys-ico-wand)\"/></g></g></g></svg>","fx":{"say":"挥一下魔法棒，星光一闪","moves":{"0":{"r":[-8,5,0],"o":[2.5,13.5]},"1":{"r":[-8,5,0],"o":[2.5,13.5]},"2":{"s":[1,0.5,1.15,1],"r":[0,0,90,90],"o":[11,5]}}}},"rocket":{"svg":"<svg data-ys-motion=\"rocket\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M6.401 2.991C7.061 1.715 7.391 1.077 8 1.077C8.609 1.077 8.939 1.715 9.599 2.991L9.646 3.083C9.896 3.565 10.08 3.921 10.165 4.271C10.25 4.62 10.25 5.022 10.25 5.564L10.25 10.7C10.25 11.443 10.25 11.914 9.957 12.207C9.664 12.5 9.193 12.5 8.45 12.5L7.55 12.5C6.807 12.5 6.336 12.5 6.043 12.207C5.75 11.914 5.75 11.443 5.75 10.7L5.75 5.564C5.75 5.022 5.75 4.62 5.835 4.271C5.92 3.921 6.104 3.565 6.354 3.083Z\" fill=\"var(--ys-ico-rocket-soft)\"/></g><g data-l=\"1\"><path d=\"M6.75 6.75A1.25 1.25 0 1 1 9.25 6.75A1.25 1.25 0 1 1 6.75 6.75Z\" fill=\"var(--ys-ico-rocket)\"/></g><g data-l=\"2\"><path d=\"M3 12.302C3 12.187 3 12.09 3.02 12.005C3.04 11.92 3.084 11.833 3.135 11.73L3.135 11.73C3.749 10.502 3.98 10.04 4.365 10.131C4.75 10.222 4.75 10.739 4.75 12.111L4.75 14.125C4.75 14.472 4.75 14.707 4.604 14.854C4.457 15 4.221 15 3.875 15L3.875 15C3.529 15 3.293 15 3.146 14.854C3 14.707 3 14.472 3 14.125ZM11.25 12.111C11.25 10.739 11.25 10.222 11.635 10.131C12.02 10.04 12.251 10.502 12.865 11.73L12.865 11.73C12.916 11.833 12.96 11.92 12.98 12.005C13 12.09 13 12.187 13 12.302L13 14.125C13 14.472 13 14.707 12.854 14.854C12.707 15 12.472 15 12.125 15L12.125 15C11.778 15 11.543 15 11.396 14.854C11.25 14.707 11.25 14.472 11.25 14.125Z\" fill=\"var(--ys-ico-rocket)\"/></g><g data-l=\"a0\"><path d=\"M8.404 15.644A0.5 0.5 0 0 1 7.596 15.644L7.191 15.088A1 1 0 1 1 8.809 15.088Z\" fill=\"var(--ys-ico-rocket)\"/></g></g></svg>","fx":{"say":"发动机点火，火箭升起","add":[{"layer":{"d":"M8.404 15.644A0.5 0.5 0 0 1 7.596 15.644L7.191 15.088A1 1 0 1 1 8.809 15.088Z"}}],"moves":{"all":{"y":[-0.6,-0.4]},"a0":{"rest":{"a":0},"a":1,"sy":[1.25,0.85,1],"o":[8,13.5]}}}},"hourglass":{"svg":"<svg data-ys-motion=\"hourglass\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><clipPath id=\"ys-d-hourglass-i-clip2\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M0 10.5L16 10.5L16 13.5L0 13.5Z\"/></clipPath></defs><g data-l=\"all\"><g data-l=\"0\"><path d=\"M2 1.75C2 1.529 2 1.293 2.146 1.146C2.293 1 2.529 1 2.75 1L13.25 1C13.472 1 13.707 1 13.854 1.146C14 1.293 14 1.529 14 1.75L14 1.75C14 1.971 14 2.207 13.854 2.354C13.707 2.5 13.472 2.5 13.25 2.5L2.75 2.5C2.529 2.5 2.293 2.5 2.146 2.354C2 2.207 2 1.971 2 1.75ZM2 14.25C2 14.028 2 13.793 2.146 13.646C2.293 13.5 2.529 13.5 2.75 13.5L13.25 13.5C13.472 13.5 13.707 13.5 13.854 13.646C14 13.793 14 14.028 14 14.25L14 14.25C14 14.472 14 14.707 13.854 14.854C13.707 15 13.472 15 13.25 15L2.75 15C2.529 15 2.293 15 2.146 14.854C2 14.707 2 14.472 2 14.25Z\" fill=\"var(--ys-ico-hourglass)\"/></g><g data-l=\"1\"><path d=\"M5.561 6.354C4.71 5.176 4.287 4.589 4.565 4.045C4.844 3.5 5.567 3.5 7.02 3.5L8.98 3.5C10.433 3.5 11.156 3.5 11.435 4.045C11.713 4.589 11.29 5.176 10.439 6.354L10.392 6.419C9.92 7.072 9.6 7.515 9.6 8C9.6 8.485 9.92 8.928 10.392 9.581L10.439 9.646C11.29 10.824 11.713 11.411 11.435 11.955C11.156 12.5 10.433 12.5 8.98 12.5L7.02 12.5C5.567 12.5 4.844 12.5 4.565 11.955C4.287 11.411 4.71 10.824 5.561 9.646L5.608 9.581C6.08 8.928 6.4 8.485 6.4 8C6.4 7.515 6.08 7.072 5.608 6.419Z\" fill=\"var(--ys-ico-hourglass-soft)\"/></g><g data-l=\"2\"><g clip-path=\"url(#ys-d-hourglass-i-clip2)\"><path d=\"M5.561 6.354C4.71 5.176 4.287 4.589 4.565 4.045C4.844 3.5 5.567 3.5 7.02 3.5L8.98 3.5C10.433 3.5 11.156 3.5 11.435 4.045C11.713 4.589 11.29 5.176 10.439 6.354L10.392 6.419C9.92 7.072 9.6 7.515 9.6 8C9.6 8.485 9.92 8.928 10.392 9.581L10.439 9.646C11.29 10.824 11.713 11.411 11.435 11.955C11.156 12.5 10.433 12.5 8.98 12.5L7.02 12.5C5.567 12.5 4.844 12.5 4.565 11.955C4.287 11.411 4.71 10.824 5.561 9.646L5.608 9.581C6.08 8.928 6.4 8.485 6.4 8C6.4 7.515 6.08 7.072 5.608 6.419Z\" fill=\"var(--ys-ico-hourglass)\"/></g></g></g></svg>","fx":{"say":"沙子漏下来，在下半部堆起","moves":{"2":{"sy":[0,1],"o":[8,12.5]}}}},"zap":{"svg":"<svg data-ys-motion=\"zap\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><defs><clipPath id=\"ys-d-zap-i-clip1\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M0 8L16 8L16 17L0 17Z\"/></clipPath></defs><g data-l=\"all\"><g data-l=\"0\"><path d=\"M6.793 2.787C7.642 1.463 7.921 1.028 8.294 1.16C8.667 1.291 8.612 1.804 8.445 3.368L8.206 5.604C8.162 6.015 8.135 6.268 8.284 6.434C8.433 6.6 8.688 6.6 9.101 6.6L11.803 6.6C12.483 6.6 12.832 6.6 12.974 6.86C13.116 7.12 12.928 7.414 12.561 7.986L9.207 13.213C8.358 14.537 8.079 14.972 7.706 14.84C7.333 14.709 7.388 14.196 7.555 12.632L7.794 10.396C7.838 9.985 7.865 9.732 7.716 9.566C7.567 9.4 7.312 9.4 6.899 9.4L4.197 9.4C3.517 9.4 3.168 9.4 3.026 9.14C2.884 8.88 3.072 8.586 3.439 8.014Z\" fill=\"var(--ys-ico-zap-soft)\"/></g><g data-l=\"1\"><g clip-path=\"url(#ys-d-zap-i-clip1)\"><path d=\"M6.793 2.787C7.642 1.463 7.921 1.028 8.294 1.16C8.667 1.291 8.612 1.804 8.445 3.368L8.206 5.604C8.162 6.015 8.135 6.268 8.284 6.434C8.433 6.6 8.688 6.6 9.101 6.6L11.803 6.6C12.483 6.6 12.832 6.6 12.974 6.86C13.116 7.12 12.928 7.414 12.561 7.986L9.207 13.213C8.358 14.537 8.079 14.972 7.706 14.84C7.333 14.709 7.388 14.196 7.555 12.632L7.794 10.396C7.838 9.985 7.865 9.732 7.716 9.566C7.567 9.4 7.312 9.4 6.899 9.4L4.197 9.4C3.517 9.4 3.168 9.4 3.026 9.14C2.884 8.88 3.072 8.586 3.439 8.014Z\" fill=\"var(--ys-ico-zap)\"/></g></g></g></svg>","fx":{"say":"闪电重新劈下来，落地时压一下","moves":{"all":{"a":[0.35,1,1],"y":[-0.75,0.25,0],"sy":[1,0.9,1],"o":[8,15]}}}},"radar":{"svg":"<svg data-ys-motion=\"radar\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\" fill=\"var(--ys-ico-radar-soft)\"/></g><g data-l=\"1\"><path d=\"M11.75 8A3.75 3.75 0 1 1 8 4.25\" fill=\"none\" stroke=\"var(--ys-ico-radar)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g><g data-l=\"2\"><path d=\"M8 8L12.24 3.76\" fill=\"none\" stroke=\"var(--ys-ico-radar)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g><g data-l=\"3\"><path d=\"M6.75 8A1.25 1.25 0 1 1 9.25 8A1.25 1.25 0 1 1 6.75 8Z\" fill=\"var(--ys-ico-radar)\"/></g></g></svg>","fx":{"say":"扫描线绕中心转一圈","moves":{"2":{"r":360,"o":[8,8]},"3":{"r":360,"o":[8,8]}}}},"circle-arrow-left":{"svg":"<svg data-ys-motion=\"circle-arrow-left\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8Z\" fill=\"var(--ys-ico-circle-arrow-left-soft)\"/></g><g data-l=\"1\"><path d=\"M11.25 8H4.75M7.5 5.25L4.75 8L7.5 10.75\" fill=\"none\" stroke=\"var(--ys-ico-circle-arrow-left)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\"/></g></g></svg>","fx":{"say":"箭头向左推一下","moves":{"1":{"x":[-1,0]}}}},"paintbrush":{"svg":"<svg data-ys-motion=\"paintbrush\" style=\"display:block;flex-shrink:0;\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><g transform=\"translate(8 8) scale(1.083) translate(-8 -8)\"><g data-l=\"all\"><g data-l=\"0\"><path d=\"M2.626 13.374C1.845 12.593 1.845 11.327 2.626 10.546L4.641 8.53L7.47 11.359L5.454 13.374C4.673 14.155 3.407 14.155 2.626 13.374Z\" fill=\"var(--ys-ico-paintbrush)\"/></g><g data-l=\"1\"><path d=\"M6.762 9.237C6.275 8.75 6.275 7.958 6.762 7.47L11.854 2.378C12.342 1.891 13.134 1.891 13.621 2.378L13.621 2.378C14.109 2.866 14.109 3.658 13.621 4.146L8.53 9.237C8.042 9.725 7.25 9.725 6.762 9.237Z\" fill=\"var(--ys-ico-paintbrush-soft)\"/></g></g></g></svg>","fx":{"say":"画笔来回刷两下","ms":800,"moves":{"all":{"x":[-0.5,0.5,-0.5,0],"y":[-0.5,0.5,-0.5,0]}}}}};

function ysKubaiIconSvg(name, size = 15) {
    const item = YS_KUBAI_DUOTONE[name];
    if (!item) return '';
    const px = Number(size) || 15;
    return item.svg.replace('width="16"', 'width="' + px + '"').replace('height="16"', 'height="' + px + '"');
}

function ysKubaiMotionIconSvg(name, size = 15) {
    const item = YS_KUBAI_DUOTONE[name];
    if (!item || !item.fx) return '';
    return ysKubaiIconSvg(name, size);
}

function ysKubaiMotionFx(name) {
    const item = YS_KUBAI_DUOTONE[name];
    return item && item.fx ? item.fx : null;
}

(function () {
// Copyright (c) 2026 Kubai087. Licensed under the Kubai Icons License; see LICENSE.
// Hover motion runtime for the two-tone solid style (双色面性). The motions themselves are in
// motions.mjs; this file has no imports, so a page can carry it as is.
//
// Rhythm: on hover, 480ms on cubic-bezier(.34, 1.56, .64, 1), which overshoots a little and
// springs back, to a pose that holds while hovered; on leave, 360ms back to rest without
// overshoot. Keyframed motions (a swing, a shake, a part that leaves and comes back) spread
// their keyframes evenly in time and add STEP ms for each one after the first; a spec can set
// its own total with ms.
//
// A pose maps keys to values:
//   x, y     move           r   turn in degrees   s, sx, sy   scale (rest 1)
//   a        opacity        w   how much of a stroke is drawn (rest 1)
//   o        [x, y] the point turns and scales are about (default [8, 8])
//   rest     the pose at rest, when it isn't the default: { a: 0 } for a part that only shows
//            on hover
// A value is the pose held on hover, or a list of keyframes ending on the held pose.
//
// Render with render(withMotion(icon, spec), { motion: true }) so the layers carry data-l; then
// animate(svg, spec) returns { hover(on) }.

/**
 * The icon with every layer named by its index (data-l), plus the copies and the hover-only
 * parts the spec asks for:
 *   copy: [{ of: [indexes], at? }]  copies drawn exactly over those layers, named c0, c1, …
 *   add:  [{ layer, at? }]          parts that exist only for the motion, named a0, a1, …
 * at is the position in the layer list (default: on top of everything).
 */
function withMotion(icon, spec) {
  const layers = icon.layers.map((l, i) => ({ ...l, n: i, part: l.part ?? `#${i}` }));
  let k = 0;
  for (const c of spec?.copy || []) layers.splice(c.at ?? layers.length, 0, ...c.of.map((i) => ({ ...layers.find((l) => l.n === i), n: `c${k++}` })));
  k = 0;
  for (const a of spec?.add || []) layers.splice(a.at ?? layers.length, 0, { ...a.layer, n: `a${k}`, part: a.layer.part ?? `+${k++}` });
  return { ...icon, layers };
}

const DURATION = 480;
const STEP = 110;
const BACK = 360;

function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t;
  const sy = (t) => ((ay * t + by) * t + cy) * t;
  const dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      if (Math.abs(e) < 1e-5) break;
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return sy(t);
  };
}
/** Into the hover pose: a small overshoot that springs back. */
const EASE = bezier(0.34, 1.56, 0.64, 1);
/** Back to rest: eased out, no overshoot. */
const EASE_BACK = bezier(0.33, 1, 0.68, 1);

const REST = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1, a: 1, w: 1 };
const KEYS = Object.keys(REST);
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const restOf = (p) => ({ ...REST, ...(p.rest || {}) });
// One key from `from` to v (a value or keyframes) at time share q.
// Keys that keep moving the same way are one stretch: the motion runs through them without
// stopping and slows only where it turns back or holds still.
function track(from, v, q, ease) {
  const pts = [from, ...(Array.isArray(v) ? v : [v])], n = pts.length - 1;
  if (n === 1) return from + (pts[1] - from) * ease(q);
  // q below 0 would index before the first keyframe and give NaN.
  const k = Math.min(n - 1e-9, Math.max(0, q * n)), way = (j) => Math.sign(pts[j + 1] - pts[j]);
  let a = Math.floor(k), b = a + 1;
  const d = way(a);
  if (d) { while (a > 0 && way(a - 1) === d) a--; while (b < n && way(b) === d) b++; }
  const t = (k - a) / (b - a);
  return pts[a] + (pts[b] - pts[a]) * (b === n ? ease(t) : inOut(t));
}
const count = (p) => Math.max(1, ...KEYS.filter((k) => Array.isArray(p[k])).map((k) => p[k].length));
/** How long the hover motion of one icon runs, in ms. */
const duration = (spec) => spec?.ms ?? DURATION + STEP * (Math.max(1, ...Object.values(spec?.moves || {}).map(count)) - 1);
/** The values of one pose's keys at time share q, from `from` toward the hover pose (on) or rest. */
function values(p, q, from, on = true) {
  const r = restOf(p), o = {};
  for (const k of KEYS) if (k in p || (p.rest && k in p.rest)) o[k] = track((from || r)[k] ?? r[k], on ? (k in p ? p[k] : r[k]) : r[k], q, on ? EASE : EASE_BACK);
  return o;
}
const f = (v) => +v.toFixed(3);
const unit = (v) => f(Math.min(1, Math.max(0, v)));
/** The transform for a set of values. */
function transform(p, v) {
  const g = (k) => (k in v ? v[k] : REST[k]);
  const [ox, oy] = p.o || [8, 8];
  const s = g('s'), sx = s * g('sx'), sy = s * g('sy');
  return `translate(${f(g('x') + ox)} ${f(g('y') + oy)}) rotate(${f(g('r'))}) scale(${f(sx)} ${f(sy)}) translate(${-ox} ${-oy})`;
}
/** Transform, opacity and stroke dash of one pose t of the way through its hover motion. */
function pose(p, t) {
  const v = values(p, t);
  return { transform: transform(p, v), opacity: 'a' in v ? unit(v.a) : null, dash: 'w' in v ? `${unit(v.w)} 2` : null, hide: 'w' in v && v.w < 0.01 };
}

/** Attaches hover motion to an <svg> rendered with motion: true. */
function animate(svg, spec) {
  const raf = globalThis.requestAnimationFrame || ((fn) => setTimeout(() => fn(Date.now()), 16));
  const caf = globalThis.cancelAnimationFrame || clearTimeout;
  let reduced = false;
  try { reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* not a browser */ }
  const els = Object.keys(spec?.moves || {}).map((k) => ({ p: spec.moves[k], list: [...svg.querySelectorAll(`[data-l="${k}"]`)], cur: restOf(spec.moves[k]) }));
  const long = duration(spec);
  let on = false, frame = 0;
  const paint = (el) => {
    const t = transform(el.p, el.cur);
    for (const node of el.list) {
      node.setAttribute('transform', t);
      if ('a' in el.p || el.p.rest?.a !== undefined) node.setAttribute('opacity', unit(el.cur.a));
      // A stroke not yet drawn hides entirely; its round caps would otherwise leave a dot.
      if ('w' in el.p) { node.setAttribute('stroke-dasharray', `${unit(el.cur.w)} 2`); node.setAttribute('stroke-opacity', el.cur.w < 0.01 ? 0 : 1); }
    }
  };
  // Parts that only show on hover start hidden.
  for (const el of els) if (el.p.rest) paint(el);
  return {
    hover(next) {
      if (Boolean(next) === on || !els.length) return;
      on = Boolean(next); caf(frame);
      // A motion cut short starts from where it is.
      const from = els.map((el) => ({ ...el.cur }));
      if (reduced) { els.forEach((el, i) => { el.cur = { ...el.cur, ...values(el.p, 1, from[i], on) }; paint(el); }); return; }
      const run = on ? long : BACK, t0 = performance.now();
      const tick = (t) => {
        if (!svg.isConnected) { caf(frame); return; }
        // A frame's timestamp can be a little earlier than t0, which is read when hover changes.
        const q = Math.min(1, Math.max(0, (t - t0) / run));
        els.forEach((el, i) => { el.cur = { ...el.cur, ...values(el.p, q, from[i], on) }; paint(el); });
        if (q < 1) frame = raf(tick);
      };
      frame = raf(tick);
    },
    get hovered() { return on; }
  };
}

    globalThis.ysKubaiAttach = animate;
})();

const YS_LG_MAP_CACHE = new Map();

function ysSupportsLiquidGlassLens() {
    try {
        if (typeof CSS === 'undefined' || !CSS.supports || !CSS.supports('backdrop-filter', 'url(#a)')) {
            return false;
        }
        if (window.matchMedia && window.matchMedia('(prefers-reduced-transparency: reduce)').matches) {
            return false;
        }
        return true;
    } catch (_) {
        return false;
    }
}

async function ysBuildLiquidGlassDisplacementMap(width, height, radius, rim) {
    const w = Math.max(40, Math.round(width));
    const h = Math.max(40, Math.round(height));
    const r = Math.min(radius, Math.min(w, h) / 2);
    const effectiveRim = Math.max(4, Math.min(rim, Math.min(w, h) / 3.5));
    const cacheKey = `${w}x${h}@${r}:${effectiveRim.toFixed(1)}`;
    if (YS_LG_MAP_CACHE.has(cacheKey)) {
        return YS_LG_MAP_CACHE.get(cacheKey);
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    const maxOffset = Math.max(4, Math.round(1.1 * effectiveRim));
    const halfW = w / 2;
    const halfH = h / 2;
    const innerHalfW = halfW - r;
    const innerHalfH = halfH - r;

    for (let y = 0; y < h; y++) {
        const py = y + 0.5 - halfH;
        const ay = Math.abs(py);
        for (let x = 0; x < w; x++) {
            const px = x + 0.5 - halfW;
            const ax = Math.abs(px);

            const qx = ax - innerHalfW;
            const qy = ay - innerHalfH;
            const outDist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
            const inDist = Math.min(Math.max(qx, qy), 0);
            const d = -(outDist + inDist - r);

            let red = 128;
            let green = 128;

            if (d >= 0 && d < effectiveRim) {
                const bend = Math.pow(1 - d / effectiveRim, 2.6);
                let nx = 0;
                let ny = 0;
                if (qx > 0 && qy > 0) {
                    const len = Math.hypot(qx, qy) || 1;
                    nx = (px >= 0 ? 1 : -1) * (qx / len);
                    ny = (py >= 0 ? 1 : -1) * (qy / len);
                } else if (qx > qy) {
                    nx = px >= 0 ? 1 : -1;
                } else {
                    ny = py >= 0 ? 1 : -1;
                }
                red = Math.max(0, Math.min(255, Math.round(128 - nx * 127 * bend)));
                green = Math.max(0, Math.min(255, Math.round(128 - ny * 127 * bend)));
            }

            const idx = (y * w + x) * 4;
            data[idx] = red;
            data[idx + 1] = green;
            data[idx + 2] = 128;
            data[idx + 3] = 255;
        }
    }

    ctx.putImageData(imgData, 0, 0);
    const dataUrl = canvas.toDataURL('image/png');
    const probe = new Image();
    probe.src = dataUrl;
    try { await probe.decode(); } catch (_) {}

    const result = { dataUrl, w, h, maxOffset };
    YS_LG_MAP_CACHE.set(cacheKey, result);
    return result;
}

async function ysEnsureLiquidGlassLens({ id, width, height, radius = 24, rim = 44, colorSplit = true }) {
    if (!ysSupportsLiquidGlassLens()) return false;
    const { dataUrl, w, h, maxOffset } = await ysBuildLiquidGlassDisplacementMap(width, height, radius, rim);
    const scaleBase = maxOffset * 2;
    const scaleR = (scaleBase * 1.15).toFixed(1);
    const scaleG = scaleBase.toFixed(1);
    const scaleB = (scaleBase * 0.85).toFixed(1);

    const existing = document.getElementById(`ys-lg-svg-${id}`);
    if (existing) existing.remove();

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.id = `ys-lg-svg-${id}`;
    svg.setAttribute('data-ys-lg-lens', '1');
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));
    Object.assign(svg.style, {
        position: 'fixed',
        width: '0',
        height: '0',
        overflow: 'hidden',
        pointerEvents: 'none',
    });

    const filter = document.createElementNS(svgNS, 'filter');
    filter.setAttribute('id', id);
    filter.setAttribute('x', '0%');
    filter.setAttribute('y', '0%');
    filter.setAttribute('width', '100%');
    filter.setAttribute('height', '100%');
    filter.setAttribute('color-interpolation-filters', 'sRGB');

    if (colorSplit) {
        filter.innerHTML = `
            <feImage href="${dataUrl}" x="0" y="0" width="${w}" height="${h}" result="map"/>
            <feDisplacementMap in="SourceGraphic" in2="map" scale="${scaleR}" xChannelSelector="R" yChannelSelector="G" result="dispR"/>
            <feColorMatrix in="dispR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chR"/>
            <feDisplacementMap in="SourceGraphic" in2="map" scale="${scaleG}" xChannelSelector="R" yChannelSelector="G" result="dispG"/>
            <feColorMatrix in="dispG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chG"/>
            <feDisplacementMap in="SourceGraphic" in2="map" scale="${scaleB}" xChannelSelector="R" yChannelSelector="G" result="dispB"/>
            <feColorMatrix in="dispB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="chB"/>
            <feBlend in="chR" in2="chG" mode="screen" result="rg"/>
            <feBlend in="rg" in2="chB" mode="screen"/>
        `;
    } else {
        filter.innerHTML = `
            <feImage href="${dataUrl}" x="0" y="0" width="${w}" height="${h}" result="map"/>
            <feDisplacementMap in="SourceGraphic" in2="map" scale="${scaleG}" xChannelSelector="R" yChannelSelector="G"/>
        `;
    }

    svg.appendChild(filter);
    (document.body || document.documentElement).appendChild(svg);
    return true;
}

async function ysApplyLiquidGlassLens(el, { id, radius = 24, rim = 44, colorSplit = true } = {}) {
    if (!el || !el.isConnected || !ysSupportsLiquidGlassLens()) return;
    const rect = el.getBoundingClientRect();
    const width = Math.round(rect.width || el.offsetWidth || 0);
    const height = Math.round(rect.height || el.offsetHeight || 0);
    if (width < 32 || height < 32) return;
    const ok = await ysEnsureLiquidGlassLens({ id, width, height, radius, rim, colorSplit });
    if (!ok || !el.isConnected) return;
    const value = `var(--ys-glass-filter) url(#${id})`;
    el.style.backdropFilter = value;
    el.style.webkitBackdropFilter = value;
}

function ysCleanupLiquidGlassLenses() {
    document.querySelectorAll('svg[data-ys-lg-lens="1"]').forEach((node) => node.remove());
}
