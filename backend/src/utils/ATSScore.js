export const calculateATSScore = (resume, jobDescription) => {
  const stopWords = new Set([
    "the", "and", "for", "with", "you", "your", "are", "this", "that",
    "will", "have", "from", "who", "our", "can", "has", "was", "were",
    "job", "role", "work", "using", "use", "required", "preferred",
    "experience", "skills", "years", "year"
  ]);

  const getWords = (text) =>
    new Set((text.toLowerCase().match(/[a-z0-9+#.]+/g) || [])
      .filter((word) => word.length > 2 && !stopWords.has(word)));

  const resumeWords = getWords(resume);
  const jobWords = getWords(jobDescription);

  if (!jobWords.size) return 0;

  return Math.round(
    ([...jobWords].filter((word) => resumeWords.has(word)).length / jobWords.size) * 100
  );
};

export const calculateResumeATSScore = (resume) => {
  const text = resume.toLowerCase();

  const sections = [
    "education", "experience", "projects", "skills",
    "certifications", "certificate", "summary", "objective"
  ];

  const skills = [
    "javascript", "java", "python", "react", "node.js",
    "express", "mongodb", "mysql", "html", "css",
    "typescript", "next.js", "rest api", "git",
    "github", "docker", "aws", "tailwind", "mongoose"
  ];

  const actions = [
    "developed", "created", "built", "implemented",
    "managed", "designed", "improved", "integrated", "optimized"
  ];

  const count = (words) => words.filter((word) => text.includes(word)).length;
  const sectionScore = count(sections) / 8 * 30;
  const skillScore = count(skills) / 10 * 25;
  const actionScore = Math.min(count(actions) / 4, 1) * 15;

  const email = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(resume);
  const phone = /\+?\d[\d\s()-]{8,}\d/.test(resume);
  const contactScore = email && phone ? 15 : email || phone ? 8 : 0;
  const lengthScore = Math.min(resume.trim().length / 2000, 1) * 15;

  return Math.min(100, Math.round(
    sectionScore + skillScore + actionScore + contactScore + lengthScore
  ));
};


