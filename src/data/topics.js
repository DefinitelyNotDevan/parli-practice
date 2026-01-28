export const topics = [
  // Everyday opinions
  "Coffee is overrated",
  "Tea is superior to coffee",
  "Breakfast is the most important meal of the day",
  "Pizza is the perfect food",
  "Pineapple belongs on pizza",
  "Vanilla is the best ice cream flavor",
  "Chocolate is overrated",
  "Fast food should be more expensive",
  "Eating breakfast for dinner is acceptable",
  "Cereal is better as a snack than breakfast",

  // School and education
  "Homework should be abolished",
  "School uniforms should be mandatory",
  "Summer vacation is too long",
  "College is overrated",
  "Standardized testing should be eliminated",
  "Students should be allowed to use AI for homework",
  "Physical education should be optional",
  "Schools should start later in the morning",
  "Cursive handwriting should still be taught",
  "Group projects are unfair",

  // Technology
  "Social media does more harm than good",
  "Smartphones have made us less social",
  "Video games can be educational",
  "AI will replace most jobs",
  "Privacy no longer exists in the digital age",
  "Screen time limits are necessary for children",
  "Technology has made us lazier",
  "Self-driving cars should be the future",
  "Cash will become obsolete",
  "Online learning is as effective as in-person",

  // Lifestyle
  "Morning people are more successful",
  "City living is better than suburban living",
  "Working from home is more productive",
  "Pets are better than children",
  "Minimalism is the key to happiness",
  "Travel is the best education",
  "Success is more about luck than hard work",
  "Money can buy happiness",
  "Marriage is an outdated institution",
  "Fame is not worth pursuing",

  // Society and culture
  "Voting should be mandatory",
  "The drinking age should be lowered",
  "Tipping culture should be abolished",
  "Public transportation should be free",
  "Celebrity influence is harmful to society",
  "News media is too biased",
  "History repeats itself",
  "Art is subjective",
  "Everyone should learn a second language",
  "Sports stars are overpaid"
];

export function getRandomTopic(excludeTopic = null) {
  const availableTopics = excludeTopic
    ? topics.filter(t => t !== excludeTopic)
    : topics;
  return availableTopics[Math.floor(Math.random() * availableTopics.length)];
}
