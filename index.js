

const users = [
  {
    id: 1,
    name: "Alice",
    videos: [
      { title: "Intro", size: 80, tags: ["tutorial", "beginner"] },
      { title: "Advanced Tips", size: 120, tags: ["tutorial", "advanced"] }
    ]
  },
  {
    id: 2,
    name: "Bob",
    videos: [
      { title: "Travel Vlog", size: 200, tags: ["travel", "vlog"] },
      { title: "Food Tour", size: 150, tags: ["food", "travel"] }
    ]
  }
];


function analyzeVideos(users) {
  const finalUserObject = {
    totalSize: 0,
    uniqueTags: [],
    userStorage: {}
  };

  // calculate total video size
  //make a unique array of all the tags
  //map each user to total size of their videos.
  users.map(user => {
    let particularUserStorage = 0;
    user.videos.map(video => {
      particularUserStorage += video.size;
      video.tags.forEach(tag => {
        if(!finalUserObject.uniqueTags.includes(tag))
          finalUserObject.uniqueTags.push(tag);
      });
    });
    finalUserObject.userStorage[user.name] = particularUserStorage;
    finalUserObject.totalSize += + particularUserStorage;
  })
  return finalUserObject;
}

console.log(analyzeVideos(users));