const express = require('express');
const mongoose = require('mongoose')
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');

const cors = require('cors')

require('dotenv').config()

const app = express();
const port = 3000;
mongoose.connect("mongodb://swush07_db_user:"+encodeURIComponent(process.env.MONGO_PASS)+"@ac-skbpt4v-shard-00-00.yzw3uob.mongodb.net:27017,ac-skbpt4v-shard-00-01.yzw3uob.mongodb.net:27017,ac-skbpt4v-shard-00-02.yzw3uob.mongodb.net:27017/?ssl=true&replicaSet=atlas-oiruhs-shard-0&authSource=admin&retryWrites=true&w=majority").then(() => console.log("CONNECTED"))
  .catch(err => console.log("REAL ERROR:", err))
app.use(cors())
app.use(express.json())

const userSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: [true, 'Username is required'], 
    unique: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  age: { 
    type: Number, 
    min: 13
  },
  createdAt: { 
    type: Date, 
    default: Date.now() 
  },
  password: {
    type: String,
    required: true
  },
  subscribers: {
    type: Number,
    default: 0
  },
  role: { type: String, enum: ["user","admin"], default: "user" }
});
const User = mongoose.model('User', userSchema);
app.post('/signup',async (req, res) => {
     
    
     let user = req.body.username
     let age = req.body.age
     let role = req.body.role
     let pass = req.body.password
     let email = req.body.email

     pass = await bcrypt.hash(pass, 10);
     

const newUser = new User({
  username: user,
  email: email,
  age: age,
  role: role,
  password: pass,
});
newUser.save()
  .then(() => res.send('User saved successfully!'))
  .catch(err => res.send('Validation Error:'+ err.message));

});

app.post('/api/auth/login', async (req, res) => {
  let user = req.body.username;
  let pass = req.body.password;

  
User.findOne({ username:user })
.then(user => {
  if (!user) return res.status(401).send("Invalid credentials")
    return bcrypt.compare(pass, user.password)
  .then(match => {
    if (!match) return res.status(401).send("Invalid credentials")
      // success → issue JWT
    let token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {expiresIn : "2d"})
    res.send(token)
  })
})
.catch(err => {
  console.log(err)
  res.status(500).send("Something went wrong")
})
})
function verifyJWT(req, res, next){
  
  let bearer = req.headers.authorization
  if(bearer==null){
    return res.status(401).send("Error 401!");
  }
  let token = bearer.split(" ")[1]
  
  try{
    let decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded
    next()
  }
  catch{
    return res.status(401).send("Error 401.")
  }


}

function verifyAdmin(req, res, next){
  
  let bearer = req.headers.authorization
  if(bearer==null){
    return res.status(401).send("Error 401!");
  }
  let token = bearer.split(" ")[1]
  
  try{
    let decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    if(req.user.role == "admin"){
      next()
    }
    else{
      return res.status(403).send("Error 403.")
    }
  }
  catch{
    return res.status(401).send("Error 401.");
  }
}
const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  videoUrl: {
    type: String, 
    required: true
  },
  views: {
    type: Number,
    default: 0
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User'
  },
  timestamp: {
    type: Date,
    default: Date.now()
  }
});
const Video = mongoose.model('Video', videoSchema)

const vidInteractionSchema = new mongoose.Schema({
  text: {
    type: String
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  likes: {
    type: Number,
    default: 0
  }
});
const vidInteraction = mongoose.model('vidInteraction', vidInteractionSchema)

const likedVideosSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video'
  }
});
const likedVideos = mongoose.model('likedVideos', likedVideosSchema)

const subscribedSchema = new mongoose.Schema({
  subscriber: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  channel: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User'
  }
})
const Subscription = mongoose.model('subscribed', subscribedSchema);

const commentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video'
  },
  text: {
    type: String,
    required: true
  }
});
const comment = mongoose.model("comments", commentSchema);

app.post('/api/videos', verifyJWT, async(req, res) => {
  let title = req.body.title;
  let description = req.body.description;
  let videoUrl = req.body.videoUrl;
  let owner = req.user.id
  new Video({ title, description, videoUrl, owner: req.user.id }).save().then(saved => res.status(201).send("saved")).catch(err => res.send("validation error" + err.message))


})

app.get('/api/videos', async(req, res) => {
  let videos = await Video.find().populate('owner','username');
  res.send(videos);
});

app.get('/api/videos/:id', async(req, res) => {
  try{
    let id = req.params.id;
    let video = await Video.findByIdAndUpdate(id, { $inc: {'views' : 1} }, { returnDocument: 'after' }).populate('owner', 'username subscribers');
    return res.status(200).send(video);
  }
  catch{
    return res.status(404).send("Video does not exist.");
  }
});

app.get('/api/videos/search/:query', async(req, res) => {
   try {
    const qu = req.params.query; // Get the search query from URL params (e.g., /api/search?q=cat+videos)
    const q = qu.replace(/\+/g, " ");

    if (!q) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const videos = await Video.aggregate([
      {
        $search: {
          index: "default", // The name of your Atlas Search index
          text: {
            query: q,
            path: ["title", "description"], // Fields to search across
            fuzzy: {
              maxEdits: 2, // Allows up to 2 character typos for close matches
              prefixLength: 1 // Requires the first character to match
            }
          }
        }
      },
      {
        // Add a relevance score so you can see how well it matched
        $addFields: {
          score: { $meta: "searchScore" }
        }
      },
      {
        $limit: 5 // Limit results for performance, just like YouTube
      }
    ]);

    res.status(200).json(videos);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error during search" });
  }
})


app.put('/api/videos/:id',verifyJWT, async(req, res) => {
  try{
    let id = req.params.id;
    let video = await Video.findById(id);
    if(video == null){
      return res.status(404).send("Error 404!");
    }
    if(video.owner.toString() != req.user.id){
      return res.status(403).send("Forbidden!");
    }
    else{
      const { title, description, videoUrl } = req.body;
      if(title) {video.title = title};
      if(description){video.description = description};
      if(videoUrl){video.videoUrl = videoUrl};

      const updated = await video.save();
      res.json(updated)
    }
    
  }
  catch(err){
    console.log(err.message);
    return res.status(500).send("Something went wrong.");
    
  }

})

app.delete('/api/video/:id', verifyJWT, async(req, res) => {
   try{
    let id = req.params.id;
    let video = await Video.findById(id);
    if(video == null){
      return res.status(404).send("Error 404!");
    }
    if(video.owner.toString() != req.user.id){
      return res.status(403).send("Forbidden!");
    }
    else{
     Video.find({ id:id }).remove().exec();

    }
    
  }
  catch(err){
    console.log(err.message);
    return res.status(500).send("Something went wrong.");
    
  }
})

app.post('/api/videos/:id/like', verifyJWT, async(req, res) => {
  try{
    
    let id = req.params.id;
    
    let video = await Video.findById(id);
    if(video == null){
      return res.status(404).send("Error 404!");
    }
    let user = await User.findById(req.user.id);
    let liked = await likedVideos.findOne({ user: req.user.id, video: id});
    if(!liked){
      let like = new likedVideos({
      video: video,
      user: user
    });
    await like.save()
    return res.status(200).send("OK!");
    }
    else{
      await likedVideos.findOneAndDelete({ user: req.user.id, video: id });
      return res.status(200).send("Deleted a like!");
    }
    
  }
  catch(err){
    console.log(err.message);
    return res.status(500).send("Something went wrong.");
    
  }
})

app.post('/api/videos/:id/comments', verifyJWT, async (req, res) => {
    try{
    
    let id = req.params.id;
    let c = req.body.text
    
    let video = await Video.findById(id);
    if(video == null){
      return res.status(404).send("Error 404!");
    }
    let user = await User.findById(req.user.id);
  
    let commented = new comment({
      video: video,
      user: user,
      text: c

    })
    await commented.save();
    return res.status(200).send(`OK! sent ${c}`);
    
  }
  catch(err){
    console.log(err.message);
    return res.status(500).send("Something went wrong.");
    
  }
})

app.get('/api/videos/:id/comments', async(req, res) => {
  try {
    const comments = await Comment.find({ video: req.params.id })
      .populate('user', 'username')
    return res.status(200).json(comments)
  } catch(err) {
    console.log(err.message)
    return res.status(500).send("Something went wrong.")
  }
})


app.delete('/api/comments/:commentId', verifyJWT, async(req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId)
    if (!comment) return res.status(404).send("Comment not found.")
    if (comment.user.toString() !== req.user.id) return res.status(403).send("Forbidden!")
    await comment.deleteOne()
    return res.status(200).send("Comment deleted.")
  } catch(err) {
    console.log(err.message)
    return res.status(500).send("Something went wrong.")
  }
})

// Subscribe toggle (protected)
app.post('/api/users/:id/subscribe', verifyJWT, async(req, res) => {
  try {
    if (req.user.id === req.params.id) {
      return res.status(400).send("Cannot subscribe to yourself!")
    }
    
    const existing = await Subscription.findOne({ 
      subscriber: req.user.id, 
      channel: req.params.id 
    })
    
    if (!existing) {
      await new Subscription({ 
        subscriber: req.user.id, 
        channel: req.params.id 
      }).save()
      return res.status(200).send("Subscribed!")
    } else {
      await Subscription.findOneAndDelete({ 
        subscriber: req.user.id, 
        channel: req.params.id 
      })
      return res.status(200).send("Unsubscribed!")
    }
  } catch(err) {
    console.log(err.message)
    return res.status(500).send("Something went wrong.")
  }
})

app.get('/api/trending',async (req, res)=>{
  try{
 let sorted_videos = await Video.find({})
  .sort({ views: -1 })
  .populate('owner', 'username')
  return res.status(200).send(sorted_videos); 
}
catch(err) {
    console.log(err.message)
    return res.status(500).send("Something went wrong.")
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);

});