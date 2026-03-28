// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Box,
//   Grid,
//   Typography,
//   Button,
//   useTheme,
//   Link,
//   ListItemButton,
//   ListItem,
//   ListItemText,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import React from "react";
// import BlogRoutes from "../routes/BlogRoutes";

// // ✅ Inline SVG replacements
// const YoutubeIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
//     <path
//       fill="currentColor"
//       d="M549.655 124.083c-6.281-23.65-24.787-42.207-48.497-48.498C498.428 64 288 64 288 64S77.572 64 54.842 75.582c-23.71 6.291-42.216 24.798-48.497 48.498C0 146.428 0 256 0 256s0 109.572 5.345 131.917c6.281 23.65 24.787 42.207 48.497 48.498C77.572 448 288 448 288 448s210.428 0 233.158-11.582c23.71-6.291 42.216-24.798 48.497-48.498C576 365.572 576 256 576 256s0-109.572-5.345-131.917zm-31.258 152.091L232.023 378.026V134.974l286.374 152.091z"
//     />
//   </svg>
// );

// const TwitterIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
//     <path
//       fill="currentColor"
//       d="M389.2 48h70.6L305.6 224.2 487 464H397.4L267.6 309.9 119.5 464H78.2L249.3 286.9 64 48h94L245.8 191.7 389.2 48zM364.5 423.8h53.7L138.5 89.2H82.8L364.5 423.8z"
//     />
//   </svg>
// );

// const LinkedinIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
//     <path
//       fill="currentColor"
//       d="M416 32H32C14.3 32 0 46.3 0 64v384c0 17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32zM135.2 416H77.1V192h58.1v224zM106.1 169.1c-19.1 0-34.7-15.6-34.7-34.7c0-19.1 15.6-34.7 34.7-34.7s34.7 15.6 34.7 34.7c0 19.1-15.6 34.7-34.7 34.7zm276.9 246.9h-57.9V326c0-23.7-19.3-43-43-43c-23.7 0-43 19.3-43 43v90H188.1V192h57.9v25.2c9.8-19.7 32.1-43 72-43c55.6 0 100 44.4 100 100v141.8z"
//     />
//   </svg>
// );

// export default function ProductPage({ editorView }) {
//   const theme = useTheme();

//   const faqs = [
//     {
//       q: "Is it safe to compare JSON data online?",
//       a: "Yes, your JSON data is processed securely. All comparisons happen directly in your browser, and no data is stored or shared with any server, ensuring complete privacy.",
//     },
//     {
//       q: "Do I need an account to compare JSON files?",
//       a: "No, you don’t need to sign up or log in. The JSON Compare tool works instantly and is completely free to use — just paste your JSONs and click Compare.",
//     },
//     {
//       q: "Can this tool highlight the same and different values?",
//       a: "Yes! The tool shows which key–value pairs are identical and which are different, with color highlights and a count of equal vs. different pairs.",
//     },
//     {
//       q: "Does it support nested or complex JSON objects?",
//       a: "Absolutely. The tool can handle nested JSON objects and compares each key–value path individually for accurate results.",
//     },
//     {
//       q: "Can I ignore specific keys during comparison?",
//       a: "Yes, you can choose to ignore certain keys like 'timestamp' or 'id' if you don’t want them included in the comparison results.",
//     },
//   ];

//   const features = [
//     {
//       title: "Compare JSON Objects Instantly",
//       desc: "Quickly compare two JSON objects side by side. Highlight matching and different key–value pairs with color-coded results.",
//     },
//     {
//       title: "Count Equal and Different Values",
//       desc: "Get instant insights with a summary showing how many key–value pairs are equal and how many differ between two JSONs.",
//     },
//     {
//       title: "Support for Nested JSON Structures",
//       desc: "Easily handle complex or nested JSON data. The tool compares every key path for accurate and detailed difference detection.",
//     },
//     {
//       title: "Ignore Keys and Customize Comparison",
//       desc: "Skip certain keys like 'id' or 'timestamp' during comparison. Fine-tune your comparison for cleaner, more meaningful results.",
//     },
//   ];
//   console.log(BlogRoutes);

//   return (
//     <Box>
//       {/* HERO SECTION */}
//       <Box sx={{ textAlign: "center", py: 6 }}>
//         <Typography variant="h1" sx={{ fontSize: "30px", fontWeight: 700 }}>
//           JSON Editor Online – Format, Validate & Beautify Instantly
//         </Typography>
//         <Typography
//           variant="body1"
//           sx={{ fontSize: "15px", mt: 2, maxWidth: "700px", mx: "auto" }}
//         >
//           Our JSON editor online helps developers, testers, and students edit,
//           validate, and beautify JSON directly in the browser. No installation
//           needed.
//         </Typography>
//         <Box sx={{ mt: 3, display: "flex", justifyContent: "center", gap: 2 }}>
//           <Button
//             variant="contained"
//             size="large"
//             onClick={() => {
//               editorView.focus();
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}
//             href="https://json-format.com/"
//             target="_blank"
//           >
//             Start Using JSON Editor Online
//           </Button>
//           <Button
//             variant="outlined"
//             size="large"
//             href="https://chrome.google.com/webstore"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Install Chrome Extension
//           </Button>
//         </Box>
//       </Box>

//       {/* FEATURES SECTION */}
//       <Box sx={{ py: 8, px: 4 }}>
//         <Typography
//           component="h2"
//           sx={{
//             textAlign: "center",
//             mb: 2,
//             fontSize: "38px",
//             fontWeight: 700,
//             color: theme.palette.primary.main,
//           }}
//         >
//           JSON Compare Tool Features
//         </Typography>
//         <Typography
//           component="h3"
//           sx={{
//             textAlign: "center",
//             mb: 8,
//             fontSize: "20px",
//             color: "#333",
//           }}
//         >
//           Highlight Same & Different Key–Value Pairs with Real-Time Count
//         </Typography>

//         <Grid container spacing={6} sx={{ justifyContent: "center" }}>
//           {features.map((f, i) => (
//             <Grid item xs={12} md={6} key={i}>
//               <Typography
//                 component="h3"
//                 sx={{
//                   fontSize: "22px",
//                   fontWeight: 600,
//                   mb: 1,
//                   color: theme.palette.primary.main,
//                 }}
//               >
//                 {f.title}
//               </Typography>
//               <Typography
//                 component="p"
//                 sx={{ fontSize: "17px", color: "#333", maxWidth: "90%" }}
//               >
//                 {f.desc}
//               </Typography>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       {/* WHY CHOOSE */}
//       <Box sx={{ py: 6, maxWidth: "800px", mx: "auto" }}>
//         <Typography
//           component="h2"
//           sx={{ fontSize: "28px", fontWeight: 600, mb: 3 }}
//         >
//           Why Choose Our JSON Compare Tool Online?
//         </Typography>
//         <ul style={{ fontSize: "18px", lineHeight: "1.8" }}>
//           <li>
//             ✅ <strong>Free JSON Comparison</strong> – No sign-up or
//             installation needed. Compare JSON objects instantly online.
//           </li>
//           <li>
//             ✅ <strong>Highlights Same & Different Values</strong> – See
//             matching and different key–value pairs with clear color coding.
//           </li>
//           <li>
//             ✅ <strong>Count Summary</strong> – Instantly view how many pairs
//             are equal and how many differ between two JSON files.
//           </li>
//           <li>
//             ✅ <strong>Supports Nested JSON Objects</strong> – Handles complex
//             structures and deeply nested key paths with ease.
//           </li>
//           <li>
//             ✅ <strong>Private & Secure</strong> – All comparisons happen
//             directly in your browser; no data is uploaded or stored.
//           </li>
//         </ul>
//       </Box>

//       {/* FAQ SECTION */}
//       <Box sx={{ py: 6, maxWidth: "800px", mx: "auto" }}>
//         <Typography
//           component="h2"
//           sx={{ fontSize: "28px", fontWeight: 600, mb: 3 }}
//         >
//           Compare Json – Common Questions
//         </Typography>
//         {faqs.map((faq, i) => (
//           <Accordion key={i}>
//             <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//               <Typography
//                 component="h3"
//                 sx={{ fontSize: "20px", fontWeight: 600 }}
//               >
//                 {faq.q}
//               </Typography>
//             </AccordionSummary>
//             <AccordionDetails>
//               <Typography variant="body1">{faq.a}</Typography>
//             </AccordionDetails>
//           </Accordion>
//         ))}
//       </Box>

//       {/* FINAL CTA */}
//       <Box
//         sx={{
//           py: 6,
//           backgroundColor: theme.palette.primary.main,
//           color: "white",
//           textAlign: "center",
//         }}
//       >
//         <Typography component="h2" sx={{ fontSize: "28px", fontWeight: 700 }}>
//           Edit JSON Online – Simple, Fast & Free
//         </Typography>
//         <Typography variant="body1" sx={{ mt: 1, mb: 3, fontSize: "18px" }}>
//           From chaos to clarity in seconds. Use our JSON editor online to
//           format, beautify, and validate JSON instantly.
//         </Typography>
//         <Button
//           size="large"
//           onClick={() => {
//             editorView.focus();
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//           sx={{ backgroundColor: "#fff", color: theme.palette.primary.main }}
//         >
//           Try JSON Editor Online Now
//         </Button>
//       </Box>

//       {/* FOOTER SECTION */}
//       <footer className="w-full bg-[#f3f8ff] px-6 py-10 text-[#1a2b6d]">
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
//           {/* Brand & Summary */}
//           <div className="md:w-[30%]">
//             <h2 className="text-2xl font-bold">
//               <span className="text-[#1a50b3]">JSON</span> Compare Tool
//             </h2>
//             <p className="mt-3 bg-white shadow-sm p-3 rounded-lg text-[15px] text-gray-700 leading-relaxed">
//               Compare JSON objects online in seconds. Highlight matching and
//               different key–value pairs, get a summary count of equal vs.
//               different values, and handle nested structures easily. Fast,
//               secure, and developer-friendly.
//             </p>
//             <p className="text-sm text-gray-500 mt-4">
//               &copy; {new Date().getFullYear()} JSON Compare Tool. All rights
//               reserved.
//             </p>
//           </div>

//           {/* Tools & Legal */}
//           <div className="md:w-1/4 text-left ">
//             {/* <h3 className="text-lg font-bold text-[#1a50b3] mb-2">
//               JSON Compare & Legal
//             </h3>
//             <ul className="space-y-2 font-medium">
//               <li>
//                 <a href="/">Compare JSON Online</a>
//               </li>
//               <li>
//                 <a href="/diff">JSON Diff Viewer</a>
//               </li>
//               <li>
//                 <a href="/privacy-policy">Privacy Policy</a>
//               </li>
//               <li>
//                 <a href="/terms-of-service">Terms of Service</a>
//               </li>
//             </ul> */}

//             {BlogRoutes.map(({ path, name }) => (
//               <ListItem key={path} disablePadding>
//                 <ListItemButton component="a" href={`/blog/${path}`}>
//                   <ListItemText primary={name} />
//                 </ListItemButton>
//               </ListItem>
//             ))}
//           </div>

//           {/* Contact & Social */}
//           <div className="flex flex-col items-center text-center flex-1">
//             <p>
//               Write to us at{" "}
//               <a
//                 href="mailto:info@json-format.com"
//                 className="text-[#1a50b3] font-medium"
//               >
//                 info@json-format.com
//               </a>
//             </p>
//             <p className="mt-3 font-semibold">Follow us:</p>
//             <div className="flex justify-center gap-6 my-3">
//               <a
//                 href="https://www.youtube.com/@JsonFormat-w8z"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <YoutubeIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//               <a
//                 href="https://x.com/json_format"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <TwitterIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//               <a
//                 href="https://www.linkedin.com/company/json-format-page"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <LinkedinIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//             </div>

//             <p className="font-semibold">Our Products</p>
//             <div className="flex items-center justify-center gap-2 mt-2">
//               <img
//                 src="https://upload.wikimedia.org/wikipedia/commons/8/87/Google_Chrome_icon_%282011%29.png"
//                 alt="Chrome"
//                 className="w-8 h-8"
//               />
//               <a
//                 href="https://chrome.google.com/webstore"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#1a2b6d] font-medium hover:underline"
//               >
//                 Chrome Extension
//               </a>
//             </div>

//             <p className="text-[#002fff] mt-3 font-medium">
//               Latest Release Version: <span className="font-bold">1.1.0</span>
//             </p>
//           </div>

//           {/* Blog Links */}
//           {/* {BlogRoutes.map(({ path, name }) => (
//             <ListItem key={path} disablePadding>
//               <ListItemButton component="a" href={`/blog/${path}`}>
//                 <ListItemText primary={name} />
//               </ListItemButton>
//             </ListItem>
//           ))} */}
//         </div>
//       </footer>
//     </Box>
//   );
// }

// import React from "react";
// import { Helmet } from "react-helmet";
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Box,
//   Grid,
//   Typography,
//   Button,
//   useTheme,
//   ListItem,
//   ListItemButton,
//   ListItemText,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import BlogRoutes from "../routes/BlogRoutes";

// const YoutubeIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
//     <path
//       fill="currentColor"
//       d="M549.655 124.083c-6.281-23.65-24.787-42.207-48.497-48.498C498.428 64 288 64 288 64S77.572 64 54.842 75.582c-23.71 6.291-42.216 24.798-48.497 48.498C0 146.428 0 256 0 256s0 109.572 5.345 131.917c6.281 23.65 24.787 42.207 48.497 48.498C77.572 448 288 448 288 448s210.428 0 233.158-11.582c23.71-6.291 42.216-24.798 48.497-48.498C576 365.572 576 256 576 256s0-109.572-5.345-131.917zm-31.258 152.091L232.023 378.026V134.974l286.374 152.091z"
//     />
//   </svg>
// );

// const TwitterIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
//     <path
//       fill="currentColor"
//       d="M389.2 48h70.6L305.6 224.2 487 464H397.4L267.6 309.9 119.5 464H78.2L249.3 286.9 64 48h94L245.8 191.7 389.2 48zM364.5 423.8h53.7L138.5 89.2H82.8L364.5 423.8z"
//     />
//   </svg>
// );

// const LinkedinIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
//     <path
//       fill="currentColor"
//       d="M416 32H32C14.3 32 0 46.3 0 64v384c0 17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32zM135.2 416H77.1V192h58.1v224zM106.1 169.1c-19.1 0-34.7-15.6-34.7-34.7c0-19.1 15.6-34.7 34.7-34.7s34.7 15.6 34.7 34.7c0 19.1-15.6 34.7-34.7 34.7zm276.9 246.9h-57.9V326c0-23.7-19.3-43-43-43c-23.7 0-43 19.3-43 43v90H188.1V192h57.9v25.2c9.8-19.7 32.1-43 72-43c55.6 0 100 44.4 100 100v141.8z"
//     />
//   </svg>
// );
// const ProductPage = ({ editorView }) => {
//   const theme = useTheme();

//   const faqs = [
//     {
//       q: "Is it safe to compare JSON data online?",
//       a: "Yes. Our JSON compare tool runs entirely in your browser. No JSON data is uploaded or stored—ensuring complete privacy and security.",
//     },
//     {
//       q: "Can I compare large JSON files?",
//       a: "Yes, you can easily compare small or large JSON files using our online JSON diff and view differences instantly.",
//     },
//     {
//       q: "What does the JSON diff feature do?",
//       a: "It highlights the exact changes between two JSON objects or files, showing additions, deletions, and modifications.",
//     },
//     {
//       q: "Does it support JSON arrays and nested data?",
//       a: "Absolutely! Our JSON comparator supports deeply nested JSON objects and arrays for precise data comparison.",
//     },
//   ];

//   const features = [
//     {
//       title: "Instant JSON Comparison",
//       desc: "Compare JSON objects or files online instantly. Identify matching and different key–value pairs with color-coded highlights.",
//     },
//     {
//       title: "JSON Diff View",
//       desc: "View detailed JSON differences side-by-side in a clean and structured diff format.",
//     },
//     {
//       title: "Online JSON Validator & Formatter",
//       desc: "Validate and format JSON before comparison to ensure accurate results. Perfect for debugging APIs and backend data.",
//     },
//     {
//       title: "Supports JSON Arrays and Nested Objects",
//       desc: "Handle complex JSON data, including arrays and nested objects, with accurate path-based comparison.",
//     },
//   ];

//   return (
//     <Box component="main" className="bg-white text-gray-900">
//       <Helmet>
//         <title>
//           JSON Compare Online | Free JSON Diff & JSON Comparator Tool
//         </title>
//         <meta
//           name="description"
//           content="Compare JSON online with our free JSON Diff tool. Upload or paste JSON files, view differences, format, and validate instantly — 100% secure and private."
//         />
//         <meta
//           name="keywords"
//           content="json compare online, json diff, compare json, online json comparator, json validator, json files, json formatter, compare tool, json data"
//         />
//         <link rel="canonical" href="https://yourdomain.com/json-compare" />
//       </Helmet>

//       {/* ✅ HERO SECTION with Main SEO h1 */}
//       <Box className="text-center py-12 px-4">
//         <Typography
//           variant="h1"
//           sx={{ fontSize: "30px", fontWeight: 700 }}
//           component="h1"
//         >
//           JSON Compare Online – Fast & Secure JSON Diff Tool
//         </Typography>

//         <Typography
//           variant="body1"
//           sx={{ fontSize: "15px", mt: 2, maxWidth: "700px", mx: "auto", mb: 2 }}
//         >
//           Compare JSON online instantly. Upload or paste your JSON files to view
//           differences, validate syntax, and highlight matching keys with our
//           free JSON compare tool.
//         </Typography>

//         <Button
//           variant="contained"
//           size="large"
//           onClick={() => {
//             editorView.focus();
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//         >
//           Compare JSON Now
//         </Button>
//       </Box>

//       {/* ✅ KEYWORD-BASED SECTIONS (h2s for SEO) */}
//       <Box className="px-6 py-10 max-w-6xl mx-auto">
//         {[
//           "json compare online",
//           "json diff",
//           "json compare",
//           "json files",
//           "view diff",
//           "compare json",
//           "compare tool",
//           "online json",
//         ].map((heading, idx) => (
//           <section key={idx} className="mb-12">
//             <Typography
//               component="h2"
//               className="text-3xl font-bold text-[#1a50b3] mb-3 capitalize"
//             >
//               {heading}
//             </Typography>
//             <Typography component="p" className="text-lg leading-relaxed">
//               Use our <strong>{heading}</strong> tool to easily find differences
//               in JSON data. Upload or paste your JSON files, view diffs in real
//               time, validate JSON syntax, and explore formatted views using our
//               online JSON comparator. The <strong>{heading}</strong> feature
//               makes debugging APIs, testing responses, and comparing data
//               simpler and faster.
//             </Typography>
//           </section>
//         ))}
//       </Box>

//       {/* ✅ FEATURE SECTION */}

//       <Box className="py-16 bg-gradient-to-b from-[#f9fbff] to-[#eef4ff] px-8">
//         <Typography
//           component="h2"
//           className="text-5xl font-extrabold text-center text-[#1a50b3] mb-14 tracking-tight"
//         >
//           Compare JSON Features
//         </Typography>

//         <Grid container spacing={6} justifyContent="center">
//           {features.map((f, i) => (
//             <Grid item xs={12} sm={6} md={4} key={i}>
//               <Box className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
//                 <Typography
//                   component="h3"
//                   className="text-2xl font-semibold mb-3 text-[#1a50b3]"
//                 >
//                   {f.title}
//                 </Typography>
//                 <Typography className="text-base text-gray-700 leading-relaxed">
//                   {f.desc}
//                 </Typography>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       {/* ✅ FAQ SECTION */}
//       <Box className="py-10 max-w-4xl mx-auto">
//         <Typography
//           component="h2"
//           className="text-3xl font-bold mb-4 text-center text-[#1a50b3]"
//         >
//           Frequently Asked Questions
//         </Typography>
//         {faqs.map((faq, i) => (
//           <Accordion key={i}>
//             <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//               <Typography component="h3" className="text-lg font-semibold">
//                 {faq.q}
//               </Typography>
//             </AccordionSummary>
//             <AccordionDetails>
//               <Typography className="text-gray-700">{faq.a}</Typography>
//             </AccordionDetails>
//           </Accordion>
//         ))}
//       </Box>

//       {/* ✅ FINAL CTA */}

//       <Box
//         sx={{
//           py: 6,
//           backgroundColor: theme.palette.primary.main,
//           color: "white",
//           textAlign: "center",
//         }}
//       >
//         <Typography component="h2" sx={{ fontSize: "28px", fontWeight: 700 }}>
//           Try JSON Compare Tool Online for Free
//         </Typography>
//         <Typography variant="body1" sx={{ mt: 1, mb: 3, fontSize: "18px" }}>
//           Compare, format, and validate JSON instantly. No signup, no uploads —
//           everything runs locally in your browser.
//         </Typography>
//         <Button
//           size="large"
//           onClick={() => {
//             editorView.focus();
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//           sx={{ backgroundColor: "#fff", color: theme.palette.primary.main }}
//         >
//           Compare JSON Online
//         </Button>
//       </Box>

//       {/* ✅ FOOTER */}
//       <footer className="w-full bg-[#f3f8ff] px-6 py-10 text-[#1a2b6d]">
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
//           <div className="md:w-[30%]">
//             <h2 className="text-2xl font-bold">
//               <span className="text-[#1a50b3]">JSON</span> Compare
//             </h2>
//             <p className="mt-3 text-gray-700 text-[15px] leading-relaxed">
//               Free online JSON compare and diff tool. Compare JSON objects, view
//               changes, format data, and validate instantly.
//             </p>
//             <p className="text-sm text-gray-500 mt-4">
//               &copy; {new Date().getFullYear()} JSON Compare Tool. All rights
//               reserved.
//             </p>
//           </div>

//           <div className="flex flex-col items-center text-center flex-1">
//             <p>
//               Write to us at{" "}
//               <a
//                 href="mailto:info@json-format.com"
//                 className="text-[#1a50b3] font-medium"
//               >
//                 info@json-format.com
//               </a>
//             </p>
//             <p className="mt-3 font-semibold">Follow us:</p>
//             <div className="flex justify-center gap-6 my-3">
//               <a
//                 href="https://www.youtube.com/@JsonFormat-w8z"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <YoutubeIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//               <a
//                 href="https://x.com/json_format"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <TwitterIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//               <a
//                 href="https://www.linkedin.com/company/json-format-page"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <LinkedinIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//             </div>

//             <p className="font-semibold">Our Products</p>
//             <div className="flex items-center justify-center gap-2 mt-2">
//               <img
//                 src="https://upload.wikimedia.org/wikipedia/commons/8/87/Google_Chrome_icon_%282011%29.png"
//                 alt="Chrome"
//                 className="w-8 h-8"
//               />
//               <a
//                 href="https://chrome.google.com/webstore"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#1a2b6d] font-medium hover:underline"
//               >
//                 Chrome Extension
//               </a>
//             </div>

//             <p className="text-[#002fff] mt-3 font-medium">
//               Latest Release Version: <span className="font-bold">1.1.0</span>
//             </p>
//           </div>

//           <div className="md:w-1/4">
//             {BlogRoutes.map(({ path, name }) => (
//               <ListItem key={path} disablePadding>
//                 <ListItemButton component="a" href={`/blog/${path}`}>
//                   <ListItemText primary={name} />
//                 </ListItemButton>
//               </ListItem>
//             ))}
//           </div>
//         </div>
//       </footer>
//     </Box>
//   );
// };

// export default ProductPage;

// import React from "react";
// import { Helmet } from "react-helmet";
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Box,
//   Grid,
//   Typography,
//   Button,
//   useTheme,
//   ListItem,
//   ListItemButton,
//   ListItemText,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// // NOTE: BlogRoutes should be defined in a separate file (e.g., '../routes/BlogRoutes')
// // For this example, we'll create a placeholder array below.

// // --- Placeholder for BlogRoutes (as it was imported but not defined here) ---
// const BlogRoutes = [
//   { path: "json-for-beginners", name: "JSON for Beginners" },
//   { path: "api-debugging-tips", name: "API Debugging Tips" },
//   { path: "why-use-json-diff", name: "Why Use JSON Diff" },
// ];
// // --------------------------------------------------------------------------

// // Custom SVG Icons (defined exactly as in your original component)
// const YoutubeIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
//     <path
//       fill="currentColor"
//       d="M549.655 124.083c-6.281-23.65-24.787-42.207-48.497-48.498C498.428 64 288 64 288 64S77.572 64 54.842 75.582c-23.71 6.291-42.216 24.798-48.497 48.498C0 146.428 0 256 0 256s0 109.572 5.345 131.917c6.281 23.65 24.787 42.207 48.497 48.498C77.572 448 288 448 288 448s210.428 0 233.158-11.582c23.71-6.291 42.216-24.798 48.497-48.498C576 365.572 576 256 576 256s0-109.572-5.345-131.917zm-31.258 152.091L232.023 378.026V134.974l286.374 152.091z"
//     />
//   </svg>
// );

// const TwitterIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
//     <path
//       fill="currentColor"
//       d="M389.2 48h70.6L305.6 224.2 487 464H397.4L267.6 309.9 119.5 464H78.2L249.3 286.9 64 48h94L245.8 191.7 389.2 48zM364.5 423.8h53.7L138.5 89.2H82.8L364.5 423.8z"
//     />
//   </svg>
// );

// const LinkedinIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
//     <path
//       fill="currentColor"
//       d="M416 32H32C14.3 32 0 46.3 0 64v384c0 17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32zM135.2 416H77.1V192h58.1v224zM106.1 169.1c-19.1 0-34.7-15.6-34.7-34.7c0-19.1 15.6-34.7 34.7-34.7s34.7 15.6 34.7 34.7c0 19.1-15.6 34.7-34.7 34.7zm276.9 246.9h-57.9V326c0-23.7-19.3-43-43-43c-23.7 0-43 19.3-43 43v90H188.1V192h57.9v25.2c9.8-19.7 32.1-43 72-43c55.6 0 100 44.4 100 100v141.8z"
//     />
//   </svg>
// );

// // NOTE: The 'editorView' prop is expected to be a ref or object from a parent component
// // that controls the JSON editing interface, allowing the CTA buttons to focus it.
// const ProductPage = ({ editorView = { focus: () => console.log("Focus Editor") } }) => {
//   const theme = useTheme();

//   const faqs = [
//     {
//       q: "Is it safe to compare JSON data online?",
//       a: "Yes. Our JSON compare tool runs entirely in your browser. No JSON data is uploaded or stored—ensuring complete privacy and security.",
//     },
//     {
//       q: "Can I compare large JSON files?",
//       a: "Yes, you can easily compare small or large JSON files using our online JSON diff and view differences instantly.",
//     },
//     {
//       q: "What does the JSON diff feature do?",
//       a: "It highlights the exact changes between two JSON objects or files, showing additions, deletions, and modifications.",
//     },
//     {
//       q: "Does it support JSON arrays and nested data?",
//       a: "Absolutely! Our JSON comparator supports deeply nested JSON objects and arrays for precise data comparison.",
//     },
//   ];

//   const features = [
//     {
//       title: "Instant JSON Comparison",
//       desc: "Compare JSON objects or files online instantly. Identify matching and different key–value pairs with color-coded highlights.",
//     },
//     {
//       title: "JSON Diff View",
//       desc: "View detailed JSON differences side-by-side in a clean and structured diff format.",
//     },
//     {
//       title: "Online JSON Validator & Formatter",
//       desc: "Validate and format JSON before comparison to ensure accurate results. Perfect for debugging APIs and backend data.",
//     },
//     {
//       title: "Supports JSON Arrays and Nested Objects",
//       desc: "Handle complex JSON data, including arrays and nested objects, with accurate path-based comparison.",
//     },
//   ];

//   // This array drives the highly SEO-optimized H2 sections
//   const seoHeadings = [
//     "json compare online",
//     "json diff",
//     "json compare",
//     "json files",
//     "view diff",
//     "compare json",
//     "compare tool",
//     "online json",
//   ];

//   return (
//     <Box component="main" className="bg-white text-gray-900">
//       {/* ✅ SEO METADATA */}
//       <Helmet>
//         <title>
//           JSON Compare Online | Free JSON Diff & JSON Comparator Tool
//         </title>
//         <meta
//           name="description"
//           content="Compare JSON online with our free JSON Diff tool. Upload or paste JSON files, view differences, format, and validate instantly — 100% secure and private."
//         />
//         <meta
//           name="keywords"
//           content="json compare online, json diff, compare json, online json comparator, json validator, json files, json formatter, compare tool, json data"
//         />
//         <link rel="canonical" href="https://yourdomain.com/json-compare" />
//       </Helmet>

//       {/* -------------------- ✅ HERO SECTION (H1) -------------------- */}
//       <Box className="text-center py-12 px-4">
//         <Typography
//           variant="h1"
//           sx={{ fontSize: "30px", fontWeight: 700 }}
//           component="h1"
//         >
//           JSON Compare Online – Fast & Secure JSON Diff Tool
//         </Typography>

//         <Typography
//           variant="body1"
//           sx={{ fontSize: "15px", mt: 2, maxWidth: "700px", mx: "auto", mb: 2 }}
//         >
//           Compare JSON online instantly. Upload or paste your JSON files to view
//           differences, validate syntax, and highlight matching keys with our
//           free JSON compare tool.
//         </Typography>

//         <Button
//           variant="contained"
//           size="large"
//           // Calls the focus function on the editor prop and scrolls to the top
//           onClick={() => {
//             editorView.focus();
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//         >
//           Compare JSON Now
//         </Button>
//       </Box>

//       <hr />

//       {/* -------------------- ✅ SEO KEYWORD SECTIONS (H2s) -------------------- */}
//       <Box className="px-6 py-10 max-w-6xl mx-auto">
//         {seoHeadings.map((heading, idx) => (
//           <section key={idx} className="mb-12">
//             <Typography
//               component="h2"
//               className="text-3xl font-bold text-[#1a50b3] mb-3 capitalize"
//             >
//               {heading}
//             </Typography>
//             <Typography component="p" className="text-lg leading-relaxed">
//               Use our <strong>{heading}</strong> tool to easily find differences
//               in JSON data. Upload or paste your JSON files, view diffs in real
//               time, validate JSON syntax, and explore formatted views using our
//               online JSON comparator. The <strong>{heading}</strong> feature
//               makes debugging APIs, testing responses, and comparing data
//               simpler and faster.
//             </Typography>
//           </section>
//         ))}
//       </Box>

//       <hr />

//       {/* -------------------- ✅ FEATURE SECTION -------------------- */}
//       <Box className="py-16 bg-gradient-to-b from-[#f9fbff] to-[#eef4ff] px-8">
//         <Typography
//           component="h2"
//           className="text-5xl font-extrabold text-center text-[#1a50b3] mb-14 tracking-tight"
//         >
//           Compare JSON Features
//         </Typography>

//         <Grid container spacing={6} justifyContent="center">
//           {features.map((f, i) => (
//             <Grid item xs={12} sm={6} md={4} key={i}>
//               <Box className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
//                 <Typography
//                   component="h3"
//                   className="text-2xl font-semibold mb-3 text-[#1a50b3]"
//                 >
//                   {f.title}
//                 </Typography>
//                 <Typography className="text-base text-gray-700 leading-relaxed">
//                   {f.desc}
//                 </Typography>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       <hr />

//       {/* -------------------- ✅ FAQ SECTION (H2) -------------------- */}
//       <Box className="py-10 max-w-4xl mx-auto px-4">
//         <Typography
//           component="h2"
//           className="text-3xl font-bold mb-4 text-center text-[#1a50b3]"
//         >
//           Frequently Asked Questions
//         </Typography>
//         {faqs.map((faq, i) => (
//           <Accordion key={i}>
//             <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//               <Typography component="h3" className="text-lg font-semibold">
//                 {faq.q}
//               </Typography>
//             </AccordionSummary>
//             <AccordionDetails>
//               <Typography className="text-gray-700">{faq.a}</Typography>
//             </AccordionDetails>
//           </Accordion>
//         ))}
//       </Box>

//       <hr />

//       {/* -------------------- ✅ FINAL CTA (H2) -------------------- */}
//       <Box
//         sx={{
//           py: 6,
//           backgroundColor: theme.palette.primary.main,
//           color: "white",
//           textAlign: "center",
//         }}
//       >
//         <Typography component="h2" sx={{ fontSize: "28px", fontWeight: 700 }}>
//           Try JSON Compare Tool Online for Free
//         </Typography>
//         <Typography variant="body1" sx={{ mt: 1, mb: 3, fontSize: "18px" }}>
//           Compare, format, and validate JSON instantly. No signup, no uploads —
//           everything runs locally in your browser.
//         </Typography>
//         <Button
//           size="large"
//           onClick={() => {
//             editorView.focus();
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//           sx={{ backgroundColor: "#fff", color: theme.palette.primary.main }}
//         >
//           Compare JSON Online
//         </Button>
//       </Box>

//       <hr />

//       {/* -------------------- ✅ FOOTER -------------------- */}
//       <footer className="w-full bg-[#f3f8ff] px-6 py-10 text-[#1a2b6d]">
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
//           <div className="md:w-[30%]">
//             <h2 className="text-2xl font-bold">
//               <span className="text-[#1a50b3]">JSON</span> Compare
//             </h2>
//             <p className="mt-3 text-gray-700 text-[15px] leading-relaxed">
//               Free online JSON compare and diff tool. Compare JSON objects, view
//               changes, format data, and validate instantly.
//             </p>
//             <p className="text-sm text-gray-500 mt-4">
//               &copy; {new Date().getFullYear()} JSON Compare Tool. All rights
//               reserved.
//             </p>
//           </div>

//           <div className="flex flex-col items-center text-center flex-1">
//             <p>
//               Write to us at{" "}
//               <a
//                 href="mailto:info@json-format.com"
//                 className="text-[#1a50b3] font-medium"
//               >
//                 info@json-format.com
//               </a>
//             </p>
//             <p className="mt-3 font-semibold">Follow us:</p>
//             <div className="flex justify-center gap-6 my-3">
//               <a
//                 href="https://www.youtube.com/@JsonFormat-w8z"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <YoutubeIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//               <a
//                 href="https://x.com/json_format"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <TwitterIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//               <a
//                 href="https://www.linkedin.com/company/json-format-page"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
//               >
//                 <LinkedinIcon
//                   width={26}
//                   height={26}
//                   className="text-[#1a50b3]"
//                 />
//               </a>
//             </div>

//             <p className="font-semibold">Our Products</p>
//             <div className="flex items-center justify-center gap-2 mt-2">
//               <img
//                 src="https://upload.wikimedia.org/wikipedia/commons/8/87/Google_Chrome_icon_%282011%29.png"
//                 alt="Chrome"
//                 className="w-8 h-8"
//               />
//               <a
//                 href="https://chrome.google.com/webstore"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#1a2b6d] font-medium hover:underline"
//               >
//                 Chrome Extension
//               </a>
//             </div>

//             <p className="text-[#002fff] mt-3 font-medium">
//               Latest Release Version: <span className="font-bold">1.1.0</span>
//             </p>
//           </div>

//           <div className="md:w-1/4">
//             <h3 className="font-semibold mb-2 text-center md:text-left">Useful Links</h3>
//             {BlogRoutes.map(({ path, name }) => (
//               <ListItem key={path} disablePadding>
//                 <ListItemButton component="a" href={`/blog/${path}`}>
//                   <ListItemText primary={name} />
//                 </ListItemButton>
//               </ListItem>
//             ))}
//           </div>
//         </div>
//       </footer>
//     </Box>
//   );
// };

// export default ProductPage;










import React from "react";
import { Helmet } from "react-helmet";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Grid,
  Typography,
  Button,
  useTheme,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// NOTE: BlogRoutes should be defined in a separate file (e.g., '../routes/BlogRoutes')
// For this example, we'll create a placeholder array below.
const BlogRoutes = [
  { path: "json-for-beginners", name: "JSON for Beginners" },
  { path: "api-debugging-tips", name: "API Debugging Tips" },
  { path: "why-use-json-diff", name: "Why Use JSON Diff" },
];
// --------------------------------------------------------------------------

// Custom SVG Icons (defined exactly as in your original component)
const YoutubeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
    <path
      fill="currentColor"
      d="M549.655 124.083c-6.281-23.65-24.787-42.207-48.497-48.498C498.428 64 288 64 288 64S77.572 64 54.842 75.582c-23.71 6.291-42.216 24.798-48.497 48.498C0 146.428 0 256 0 256s0 109.572 5.345 131.917c6.281 23.65 24.787 42.207 48.497 48.498C77.572 448 288 448 288 448s210.428 0 233.158-11.582c23.71-6.291 42.216-24.798 48.497-48.498C576 365.572 576 256 576 256s0-109.572-5.345-131.917zm-31.258 152.091L232.023 378.026V134.974l286.374 152.091z"
    />
  </svg>
);

const TwitterIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    <path
      fill="currentColor"
      d="M389.2 48h70.6L305.6 224.2 487 464H397.4L267.6 309.9 119.5 464H78.2L249.3 286.9 64 48h94L245.8 191.7 389.2 48zM364.5 423.8h53.7L138.5 89.2H82.8L364.5 423.8z"
    />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path
      fill="currentColor"
      d="M416 32H32C14.3 32 0 46.3 0 64v384c0 17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32zM135.2 416H77.1V192h58.1v224zM106.1 169.1c-19.1 0-34.7-15.6-34.7-34.7c0-19.1 15.6-34.7 34.7-34.7s34.7 15.6 34.7 34.7c0 19.1-15.6 34.7-34.7 34.7zm276.9 246.9h-57.9V326c0-23.7-19.3-43-43-43c-23.7 0-43 19.3-43 43v90H188.1V192h57.9v25.2c9.8-19.7 32.1-43 72-43c55.6 0 100 44.4 100 100v141.8z"
    />
  </svg>
);

const ProductPage = ({
  editorView = { focus: () => console.log("Focus Editor") },
}) => {
  const theme = useTheme();

  const faqs = [
    {
      q: "Is it safe to compare JSON data online?",
      a: "Yes. Our JSON compare tool runs entirely in your browser. No JSON data is uploaded or stored—ensuring complete privacy and security.",
    },
    {
      q: "Can I compare large JSON files?",
      a: "Yes, you can easily compare small or large JSON files using our online JSON diff and view differences instantly.",
    },
    {
      q: "What does the JSON diff feature do?",
      a: "It highlights the exact changes between two JSON objects or files, showing additions, deletions, and modifications.",
    },
    {
      q: "Does it support JSON arrays and nested data?",
      a: "Absolutely! Our JSON comparator supports deeply nested JSON objects and arrays for precise data comparison.",
    },
  ];

  const features = [
    {
      title: "Instant JSON Comparison",
      desc: "Compare JSON objects or files online instantly. Identify matching and different key–value pairs with color-coded highlights.",
    },
    {
      title: "JSON Diff View",
      desc: "View detailed JSON differences side-by-side in a clean and structured diff format.",
    },
    {
      title: "Online JSON Validator & Formatter",
      desc: "Validate and format JSON before comparison to ensure accurate results. Perfect for debugging APIs and backend data.",
    },
    {
      title: "Supports JSON Arrays and Nested Objects",
      desc: "Handle complex JSON data, including arrays and nested objects, with accurate path-based comparison.",
    },
  ];

  // This array drives the highly SEO-optimized H2 sections
  const seoHeadings = [
    "json compare online",
    "json diff",
    "json compare",
    "json files",
    "view diff",
    "compare json",
    "compare tool",
    "online json",
  ];

  const handleCtaClick = () => {
    editorView.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box component="main" className="bg-white text-gray-900">
      {/* ✅ SEO METADATA */}
      <Helmet>
        <title>
          JSON Compare Online | Free JSON Diff & JSON Comparator Tool
        </title>
        <meta
          name="description"
          content="Compare JSON online with our free JSON Diff tool. Upload or paste JSON files, view differences, format, and validate instantly — 100% secure and private."
        />
        <meta
          name="keywords"
          content="json compare online, json diff, compare json, online json comparator, json validator, json files, json formatter, compare tool, json data"
        />
        <link rel="canonical" href="https://yourdomain.com/json-compare" />
      </Helmet>

      {/* -------------------- ✅ HERO SECTION (H1) -------------------- */}
      <Box className="text-center py-12 px-4">
        <Typography
          variant="h1"
          sx={{ fontSize: "30px", fontWeight: 700 }}
          component="h1"
        >
          JSON Compare Online – Fast & Secure JSON Diff Tool
        </Typography>

        <Typography
          variant="body1"
          sx={{ fontSize: "15px", mt: 2, maxWidth: "700px", mx: "auto", mb: 2 }}
        >
          Compare JSON online instantly. Upload or paste your JSON files to view
          differences, validate syntax, and highlight matching keys with our
          free JSON compare tool.
        </Typography>

        <Button variant="contained" size="large" onClick={handleCtaClick}>
          Compare JSON Now
        </Button>
      </Box>

      {/* -------------------- ✅ SEO KEYWORD SECTIONS (H2s) -------------------- */}
      <Box className="px-6 py-10 max-w-6xl mx-auto">
        {seoHeadings.map((heading, idx) => (
          <section key={idx} className="mb-12">
            <Typography
              component="h2"
              className="text-3xl font-bold text-[#1a50b3] mb-3 capitalize"
            >
              {heading}
            </Typography>
            <Typography component="p" className="text-lg leading-relaxed">
              Use our <strong>{heading}</strong> **tools** to easily find
              differences in **compare data**. Upload or paste your **json
              files**, click the **compare button**, and **view diffs**
              instantly in the **diff view**. This **online json comparator**
              lets you validate JSON syntax using the built-in **json
              validator** and explore neatly formatted views using the
              **formatter**. The **text compare** and **compare json** features
              make debugging APIs, testing responses, and comparing data simpler
              and faster.
            </Typography>
          </section>
        ))}
      </Box>

      {/* -------------------- ✅ FEATURE SECTION -------------------- */}
      <Box className="py-16 bg-gradient-to-b from-[#f9fbff] to-[#eef4ff] px-8">
        <Typography
          component="h2"
          className="text-5xl font-extrabold text-center text-[#1a50b3] mb-14 tracking-tight"
        >
          Compare JSON Features
        </Typography>

        <Grid container spacing={6} justifyContent="center">
          {features.map((f, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Box className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <Typography
                  component="h3"
                  className="text-2xl font-semibold mb-3 text-[#1a50b3]"
                >
                  {f.title}
                </Typography>
                <Typography className="text-base text-gray-700 leading-relaxed">
                  {f.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* -------------------- ✅ FAQ SECTION (H2) -------------------- */}
      <Box className="py-10 max-w-4xl mx-auto px-4">
        <Typography
          component="h2"
          className="text-3xl font-bold mb-4 text-center text-[#1a50b3]"
        >
          Frequently Asked Questions
        </Typography>
        {faqs.map((faq, i) => (
          <Accordion key={i}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="h3" className="text-lg font-semibold">
                {faq.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography className="text-gray-700">{faq.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      {/* -------------------- ✅ FINAL CTA (H2) -------------------- */}
      <Box
        sx={{
          py: 6,
          backgroundColor: theme.palette.primary.main,
          color: "white",
          textAlign: "center",
        }}
      >
        <Typography component="h2" sx={{ fontSize: "28px", fontWeight: 700 }}>
          Try JSON Compare Tool Online for Free
        </Typography>
        <Typography variant="body1" sx={{ mt: 1, mb: 3, fontSize: "18px" }}>
          Compare, format, and validate JSON instantly. No signup, no uploads —
          everything runs locally in your browser.
        </Typography>
        <Button
          size="large"
          onClick={handleCtaClick}
          sx={{ backgroundColor: "#fff", color: theme.palette.primary.main }}
        >
          Compare JSON Online
        </Button>
      </Box>

      {/* -------------------- ✅ FOOTER -------------------- */}
      <footer className="w-full bg-[#f3f8ff] px-6 py-10 text-[#1a2b6d]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
          <div className="md:w-[30%]">
            <h2 className="text-2xl font-bold">
              <span className="text-[#1a50b3]">JSON</span> Compare
            </h2>
            <p className="mt-3 text-gray-700 text-[15px] leading-relaxed">
              Free online JSON compare and diff tool. Compare JSON objects, view
              changes, format data, and validate instantly.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              &copy; {new Date().getFullYear()} JSON Compare Tool. All rights
              reserved.
            </p>
          </div>

          <div className="flex flex-col items-center text-center flex-1">
            <p>
              Write to us at{" "}
              <a
                href="mailto:info@json-format.com"
                className="text-[#1a50b3] font-medium"
              >
                info@json-format.com
              </a>
            </p>
            <p className="mt-3 font-semibold">Follow us:</p>
            <div className="flex justify-center gap-6 my-3">
              <a
                href="https://www.youtube.com/@JsonFormat-w8z"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
              >
                <YoutubeIcon
                  width={26}
                  height={26}
                  className="text-[#1a50b3]"
                />
              </a>
              <a
                href="https://x.com/json_format"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
              >
                <TwitterIcon
                  width={26}
                  height={26}
                  className="text-[#1a50b3]"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/json-format-page"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#eaf1ff] p-2 rounded-full hover:scale-110 transition-transform"
              >
                <LinkedinIcon
                  width={26}
                  height={26}
                  className="text-[#1a50b3]"
                />
              </a>
            </div>

            <p className="font-semibold">Our Products</p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/87/Google_Chrome_icon_%282011%29.png"
                alt="Chrome"
                className="w-8 h-8"
              />
              <a
                href="https://chrome.google.com/webstore"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a2b6d] font-medium hover:underline"
              >
                Chrome Extension
              </a>
            </div>

            <p className="text-[#002fff] mt-3 font-medium">
              Latest Release Version: <span className="font-bold">1.1.0</span>
            </p>
          </div>

          <div className="md:w-1/4">
            <h3 className="font-semibold mb-2 text-center md:text-left">
              Useful Links
            </h3>
            {BlogRoutes.map(({ path, name }) => (
              <ListItem key={path} disablePadding>
                <ListItemButton component="a" href={`/blog/${path}`}>
                  <ListItemText primary={name} />
                </ListItemButton>
              </ListItem>
            ))}
          </div>
        </div>
      </footer>
    </Box>
  );
};

export default ProductPage;
