function cleanText(text = "") {
  return text
    .replace(/\s+/g, " ")
    .replace(/Apply Now|Register|Share|Save|Posted.*days left/gi, "")
    .replace(/[^\x20-\x7E]/g, "") // remove weird chars
    .trim();
}

module.exports = cleanText;
