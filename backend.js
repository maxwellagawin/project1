const express = require("express");
const app = express();
const ejs = require("ejs");
const path = require("path");
const bcrypt = require('bcrypt')
const bcrypt1 = require('bcrypt')
var bodyParser = require ('body-parser')
const adminlogin = require("./mongoose")
const multer = require('multer');
// const voterslogindb = require(".//voterslogindb");
const voterslogindb = require("./db/voterlogindb");
const registersectiondb = require('./db/Register-Sectiondb')
const scheduletimedb = require("./db/scheduletime")
const candidatedb = require("./db/candidate")
const adminuserdb = require("./db/adminuser")
const auditdb = require("./db/audit")
const votesdb = require('./db/votesdb');
const CommentDB = require('./db/commentsdb');

var urlencodedParser = bodyParser.urlencoded({ extended: false })

app.set('view engine',ejs);
app.use(express.static('stylesheet'));
app.use(express.static('images'))
app.use('/uploads', express.static('public/uploads'));

app.get('/',function(req,res){
    res.render('index.ejs')
})
app.get('/SRC_ECLogin',function(req,res){
    res.render('SRC_ECLogin.ejs')
})

app.get('/voterslogin', function(req,res){
    res.render('voterslogin.ejs')
})

// app.get('/voterspage', function(req,res){
//     res.render('voterspage.ejs')
// })

app.get('/createpassword', function(req,res){
    res.render('createpassword.ejs')
})



app.get('/home',async(req,res)=>{
  const totalSections = await registersectiondb.countDocuments();
  const totalVoters = await voterslogindb.countDocuments();
  const totalSchedules = await scheduletimedb.countDocuments();
  const totalVotes = await votesdb.countDocuments();
  const totalCandidates = await candidatedb.countDocuments();
  const totalAdmins = await adminlogin.countDocuments()
  const totalComments = await CommentDB.countDocuments();
    res.render('home.ejs',{
      totalSections,
    totalVoters,
    totalSchedules,
    totalVotes,
    totalCandidates,
    totalAdmins,
    totalComments
    })
})

app.post('/SRCEChome',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name;
  const totalSections = await registersectiondb.countDocuments();
  const totalVoters = await voterslogindb.countDocuments();
  const totalSchedules = await scheduletimedb.countDocuments();
  const totalVotes = await votesdb.countDocuments();
  const totalCandidates = await candidatedb.countDocuments();
  const totalAdmins = await adminlogin.countDocuments()
  const totalComments = await CommentDB.countDocuments();
  console.log(Name)
    res.render('SRCEChome.ejs',{
      totalSections,
    totalVoters,
    totalSchedules,
    totalVotes,
    totalCandidates,
    totalAdmins,
    totalComments,
    Name
    })
})


app.get('/adminusers', async (req, res) => {
  const username = 'Admin'
        const docs = await adminlogin.find(); 
        res.render('adminusers.ejs', {username, adminlogins: docs});
   
});


app.get('/addvoters',async(req,res)=>{
  const username = 'Admin'
  const Studentpassword = 'Campus@2024'
    const docs = await voterslogindb.find();
    res.render('addvoters.ejs',{username,voterslogindbs:docs,Studentpassword})
})


app.post('/ECaddvoter',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name;
  const Studentpassword = 'Campus@2024'
    const docs = await voterslogindb.find();
    console.log(Name)
    res.render('ECaddvoters.ejs',{Name,voterslogindbs:docs,Studentpassword})
})


// GET /comments
app.get('/comments', async (req, res) => {
    try {
        const scheduletimedbs = await scheduletimedb.find(); // Elections
        const voterslogindbs = await voterslogindb.find();   // Voters
        const CommentDBs = await CommentDB.find().lean();  // Comments

        res.render('comments.ejs', {
            scheduletimedbs,
            voterslogindbs,
            CommentDBs
        });
    } catch (err) {
        console.error("Error loading comments dashboard:", err);
        res.status(500).send("Server Error");
    }
});

// GET /srceccomments
app.post('/ECcomments',urlencodedParser, async (req, res) => {
  const Name = req.body.Name
    try {
        const CommentDBs = await CommentDB.find().lean();  // Comments

        res.render('ECcomments.ejs', {
            CommentDBs,
            Name
        });
    } catch (err) {
        console.error("Error loading comments dashboard:", err);
        res.status(500).send("Server Error");
    }
});

app.get('/registersection',async(req,res)=>{
        const username = 'Admin'
        const docs= await registersectiondb.find()
        res.render('registersection.ejs',{username,registersectiondbs:docs})
    
})

app.post('/ECregistersection',urlencodedParser,async(req,res)=>{
        const Name = req.body.Name
        const docs= await registersectiondb.find()
        res.render('ECregistersection.ejs',{Name,registersectiondbs:docs})
    
})

app.get('/scheduletime',async(req,res)=>{
  const username = 'Admin'
    const candidatedbs = await candidatedb.find();
    const docs=await scheduletimedb.find()
    res.render('scheduletime.ejs',{username,scheduletimedbs:docs,candidatedbs})
})

app.post('/ECscheduletime',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name
    const candidatedbs = await candidatedb.find();
    const docs=await scheduletimedb.find()
    res.render('ECscheduletime.ejs',{Name,scheduletimedbs:docs,candidatedbs})
})

app.get('/candidate',async(req,res)=>{
  const username = 'Admin'
    const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('candidate.ejs', {username, candidatedbs, registersectiondbs });
})

app.post('/ECaddcandidate',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name;
    const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('ECaddcandidate.ejs', {Name, candidatedbs, registersectiondbs });
})

app.get('/ECaddcandidate',async(req,res)=>{
  const username = 'Admin'
    const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('ECaddcandidate.ejs', {username, candidatedbs, registersectiondbs });
})

// GET: Voters Voted Dashboard
app.get("/votersvoted", async (req, res) => {
    const scheduletimedbs = await scheduletimedb.find();
    const votesdbs = await votesdb.find();
    const voterslogindbs = await voterslogindb.find();

    res.render("votersvoted.ejs", {
        scheduletimedbs,
        votesdbs,
        voterslogindbs
    });
});


// GET: Voters Voted Dashboard
app.post("/ECvotersvoted",urlencodedParser, async (req, res) => {
  const Name = req.body.Name
    const scheduletimedbs = await scheduletimedb.find();
    const votesdbs = await votesdb.find();
    const voterslogindbs = await voterslogindb.find();

    res.render("ECvotersvoted.ejs", {
        scheduletimedbs,
        votesdbs,
        voterslogindbs,
        Name
    });
});

//routing of results for admin users
app.get('/results', async (req, res) => {
  const scheduletimedbs = await scheduletimedb.find();
  const registersectiondbs = await registersectiondb.find();
  const candidatedbs = await candidatedb.find();

  res.render('results.ejs', {scheduletimedbs,registersectiondbs,candidatedbs});
});


//routing of results for admin users
app.post('/ECresults', urlencodedParser,async (req, res) => {
  const Name = req.body.Name
  const scheduletimedbs = await scheduletimedb.find();
  const registersectiondbs = await registersectiondb.find();
  const candidatedbs = await candidatedb.find();

  res.render('ECresults.ejs', {Name,scheduletimedbs,registersectiondbs,candidatedbs});
});


// app.post("/voterscomment",urlencodedParser, async (req, res) => {

//   const election = await scheduletimedb.findById(req.params.id);
//   const comments = election 
//     ? await CommentDB.find({ electionId: election._id }).populate("voterId")
//     : [];

//   res.render("voterscomment.ejs", {
//     scheduletimedb,
//     comments,
//     votersId
//   });
// });


app.post('/voterscomment', urlencodedParser, async (req, res) => {
  try {
    const votersId = req.body.votersId;
    const votersname = req.body.votersname;
    console.log(votersname)
    console.log(votersId)

    // Get all comments
    const comments = await CommentDB.find().sort({ datePosted: -1 });

    // Map comments to include voter name
    const commentsWithNames = await Promise.all(comments.map(async (c) => {
      const voter = await voterslogindb.findOne({ id: c.voterId });
      return {
        ...c._doc,
        voterName: voter ? voter.Name : 'Anonymous'
      };
    }));

    res.render('voterscomment.ejs', { comments: commentsWithNames, votersId ,votersname});
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});







// handling files
const storage = multer.diskStorage({
    destination: "./public/uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname); // Add timestamp to filename
    },
});

const upload = multer({ storage });



//adminuser
app.post('/', urlencodedParser, async(req, res)=>{
    try {
        const user = await adminuserdb.findOne({username: req.body.adminusername})
    const ismatch = await bcrypt.compare(req.body.adminpassword, user.password)
    if(ismatch){
        // Log successful login
      await auditdb.create({
        action: 'login-success',
        user: req.body.adminusername,
        description: 'User logged in successfully'
      });
      const totalSections = await registersectiondb.countDocuments();
  const totalVoters = await voterslogindb.countDocuments();
  const totalSchedules = await scheduletimedb.countDocuments();
  const totalVotes = await votesdb.countDocuments();
  const totalCandidates = await candidatedb.countDocuments();
  const totalAdmins = await adminlogin.countDocuments()
  const totalComments = await CommentDB.countDocuments();
        res.render('home.ejs',{
      totalSections,
    totalVoters,
    totalSchedules,
    totalVotes,
    totalCandidates,
    totalAdmins,
    totalComments
    })
    }else{
        //  Log wrong password
      await auditdb.create({
        action: 'login-failed',
        user: req.body.adminusername,
        description: 'Login failed: wrong password'
      });
        console.log("Wrong password")
        res.render('index.ejs',{ error: 'Incorrect Details'})
    }
    } catch (error) {
        //Log error
    await auditdb.create({
      action: 'login-error',
      user: req.body.adminusername || 'Unknown',
      description: `Login error: ${error.message}`
    });
        console.log("Error during login",error)
        res.render('index.ejs',{ error: 'Please enter login details'})
    }
  })

//SRC EC adding
app.post('/adminusers', urlencodedParser, async(req, res)=>{
    
  const username = 'Admin'
  const password = req.body.Password
    const Confirmpassword = req.body.Confirmpassword
    console.log("password is " + password + " Confirmpassword is " + Confirmpassword)
    const hashedpassword =await bcrypt.hash(password, 10)
    if (password === Confirmpassword) {
        if (password.length <= 6 || !/[a-zA-Z]/.test(password)) {
         //Audit: password too weak
      await auditdb.create({
        action: 'add-SRC EC-failed',
        user: req.body.adminusername,
        description: 'Password too weak'
      });
            const docs = await adminlogin.find()
    res.render('adminusers.ejs',{ username,adminlogins : docs,error: "Password must be more than 6 characters and include at least one letter." })
        } else {
    const data = {
        id:Date.now().toString(),
        username:req.body.adminusername,
        password:hashedpassword
    }
    console.log(data)
    await adminlogin.insertMany([data])
    // Audit: admin user added
      await auditdb.create({
        action: 'add-SRC EC-success',
        user: req.body.adminusername,
        description: 'New admin user added successfully'
      });
    const docs = await adminlogin.find()
    res.render('adminusers.ejs',{username, adminlogins : docs })
     }
        
    } else {
        const docs = await adminlogin.find()
    res.render('adminusers.ejs',{ username,adminlogins : docs,error: 'Password do not match' })
    }
  })




  //search for SRC EC users
  app.get('/searchadmin', async (req, res) => {
  const query = req.query.query;
  const username = 'Admin'
  try {
    const docs = await adminlogin.find({
      $or: [
        { Name: { $regex: query, $options: 'i' } },
        { username: { $regex: query, $options: 'i' } },
      ]
    });
    res.render('adminusers.ejs', { username,adminlogins: docs });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).send("Internal Server Error during search");
  }
});





  //deleting SRC EC
  app.post('/deleteadminuser', urlencodedParser,async(req, res, next) => {
    try {
      const username = 'Admin'
        const result= await adminlogin.findByIdAndDelete(req.body.adminId)
        if(!result){
    // Audit: deletion failed - no user found
      await auditdb.create({
        action: 'delete-admin-failed',
        user: req.body.adminId,
        description: 'Admin deletion failed: user not found'
      });
            console.log("no data")
        }
        console.log("User deleted:", result);
    // Audit: admin deleted successfully
      await auditdb.create({
        action: 'delete-admin-success',
        user: result.username,
        description: 'Admin user deleted successfully'
      });

        //fetching data to adminusers
        const docs = await adminlogin.find()
    res.render('adminusers.ejs',{ username,adminlogins : docs })
    } catch (error) {
        console.log("Unable to delect")
    }
  });




  //SRC EC authentication
  app.post('/EClogin', urlencodedParser, async(req, res)=>{
    try {
        const user = await adminlogin.findOne({username: req.body.adminusername})
        const Name = user?.username;
        const ismatch = await bcrypt.compare(req.body.adminpassword, user.password)
    if(ismatch){
         //Audit: Successful login
      await auditdb.create({
        action: 'login-success',
        user: req.body.adminusername,
        description: 'Admin logged in successfully'
      });
      const totalSections = await registersectiondb.countDocuments();
  const totalVoters = await voterslogindb.countDocuments();
  const totalSchedules = await scheduletimedb.countDocuments();
  const totalVotes = await votesdb.countDocuments();
  const totalCandidates = await candidatedb.countDocuments();
  const totalAdmins = await adminlogin.countDocuments()
  const totalComments = await CommentDB.countDocuments();
        res.render('SRCEChome.ejs',{
      totalSections,
    totalVoters,
    totalSchedules,
    totalVotes,
    totalCandidates,
    totalAdmins,
    totalComments,
    Name
    })
    }else{
        // Audit: Wrong password
      await auditdb.create({
        action: 'login-failed',
        user: req.body.adminusername,
        description: 'Incorrect password'
      });
        console.log("Wrong password")
        res.render('index.ejs',{ error: 'Incorrect Details'})
    }
    } catch (error) {
    // Audit: Login error 
    await auditdb.create({
      action: 'login-error',
      user: req.body.adminusername || 'Unknown',
      description: `Login error: ${error.message}`
    });
        console.log("Error during login",error)
        res.render('index.ejs',{ error: 'Please enter login details'})
    }
  })



  // adding voters
  app.post('/addvoters', urlencodedParser,async(req,res)=>{
    const Studentpassword = 'Campus@2024'
    const username = 'Admin'
    const password = req.body.voterspassword
    const Confirmpassword = req.body.Confirmpassword
    console.log("password is " + password + " Confirmpassword is " + Confirmpassword)
    const hashpassword =await bcrypt1.hash(password, 10)
    const status = false
    if (password === Confirmpassword) {
        if (password.length <= 6 || !/[a-zA-Z]/.test(password)) {
    // Audit: Weak password
      await auditdb.create({
        action: 'add-voter-failed',
        user: req.body.votersusername,
        description: 'Password too weak'
      });
            const docs =await voterslogindb.find()
             res.render('addvoters.ejs',{username,Studentpassword,voterslogindbs: docs,error: "Password must be more than 6 characters and include at least one letter."}) 
        } else {
        const data1 = {
        id:Date.now().toString(),
        Name:req.body.Name,
        Enrollment:req.body.Enrollment,
        Graduation:req.body.Graduation,
        username:req.body.votersusername,
        password:hashpassword,
        Oldstudent:status
    }
    console.log(data1)
    // Audit: Voter added successfully
      await auditdb.create({
        action: 'add-voter-success',
        user: req.body.votersusername,
        description: 'New voter added'
      });
    await voterslogindb.insertMany([data1])
    const docs =await voterslogindb.find()
    res.render('addvoters.ejs',{username,Studentpassword,voterslogindbs: docs})
        }
        
    } else {
 //Audit: Passwords didn't match
    await auditdb.create({
      action: 'add-voter-failed',
      user: req.body.votersusername,
      description: 'Passwords do not match'
    });
        res.status(500).send("Password do not match");
    }
  })

   //EC adding voters
  app.post('/ECaddvoters', urlencodedParser,async(req,res)=>{
    const Studentpassword = 'Campus@2024'
    const username = 'Admin'
    const Name = req.body.SRCECName;
    const password = req.body.voterspassword
    const Confirmpassword = req.body.Confirmpassword
    console.log("password is " + password + " Confirmpassword is " + Confirmpassword)
    const hashpassword =await bcrypt1.hash(password, 10)
    const status = false
    if (password === Confirmpassword) {
        if (password.length <= 6 || !/[a-zA-Z]/.test(password)) {
    // Audit: Weak password
      await auditdb.create({
        action: 'add-voter-failed',
        user: Name,
        description: 'Password too weak'
      });
            const docs =await voterslogindb.find()
             res.render('ECaddvoters.ejs',{username,Name,Studentpassword,voterslogindbs: docs,error: "Password must be more than 6 characters and include at least one letter."}) 
        } else {
        const data1 = {
        id:Date.now().toString(),
        Name:req.body.Name,
        Enrollment:req.body.Enrollment,
        Graduation:req.body.Graduation,
        username:req.body.votersusername,
        password:hashpassword,
        Oldstudent:status
    }
    console.log(data1)
    // Audit: Voter added successfully
      await auditdb.create({
        action: 'add-voter-success ' + req.body.Name,
        user: Name,
        description: 'New voter added'
      });
    await voterslogindb.insertMany([data1])
    const docs =await voterslogindb.find()
    res.render('ECaddvoters.ejs',{username,Name,Studentpassword,voterslogindbs: docs})
        }
        
    } else {
 //Audit: Passwords didn't match
    await auditdb.create({
      action: 'add-voter-failed',
      user: Name,
      description: 'Passwords do not match'
    });
        res.status(500).send("Password do not match");
    }
  })


  //search for voters
  app.get('/searchvoters', async (req, res) => {
    const Studentpassword = 'Campus@2024'
    const username = 'Admin'
  const query = req.query.query;
  try {
    const results = await voterslogindb.find({
      $or: [
        { Name: { $regex: query, $options: 'i' } },
        { username: { $regex: query, $options: 'i' } },
        { Enrollment: { $regex: query, $options: 'i' } }
      ]
    });
    res.render('addvoters.ejs', {username,Studentpassword, voterslogindbs: results });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).send("Internal Server Error during search");
  }
});

//EC search for voters
  app.get('/ECsearchvoters', async (req, res) => {
    const Studentpassword = 'Campus@2024'
    const username = 'Admin'
  const query = req.query.query;
  const Name = req.query.SRCECName
  try {
    const results = await voterslogindb.find({
      $or: [
        { Name: { $regex: query, $options: 'i' } },
        { username: { $regex: query, $options: 'i' } },
        { Enrollment: { $regex: query, $options: 'i' } }
      ]
    });
    res.render('ECaddvoters.ejs', {Name,Studentpassword, voterslogindbs: results });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).send("Internal Server Error during search");
  }
});



//updating voters
app.post('/editvoter',urlencodedParser,async(req,res)=>{
  const Studentpassword = 'Campus@2024'
  const Name = req.body.SRCECName   
  const password = req.body.password
    const Confirmpassword = req.body.Confirmpassword
    console.log("password is " + password + " Confirmpassword is " + Confirmpassword)
    const hashpassword =await bcrypt1.hash(password, 10)
    if (password === Confirmpassword) {
        if (password.length <= 6 || !/[a-zA-Z]/.test(password)) {
     // Audit: Weak password attempt
      await auditdb.create({
        action: 'edit-voter-failed',
        user: Name,
        description: 'Password too weak during edit'
      });
             const docs =await voterslogindb.find()
             res.render('addvoters.ejs',{Name,Studentpassword,voterslogindbs: docs,error: "Password must be more than 6 characters and include at least one letter."}) 
        } else {
            try {

     const results = await voterslogindb.findByIdAndUpdate(req.body.id,{
        Name: req.body.Name, 
        Enrollment : req.body.Enrollment, 
        Graduation : req.body.Graduation, 
        username : req.body.votersusername, 
        password:req.body.hashpassword})
     console.log(results)
     // Audit: Successful voter edit
        await auditdb.create({
          action: 'edit-voter-success ' + req.body.votersusername,
          user: Name,
          description: 'Voter record updated'
        });
        const docs =await voterslogindb.find()
    res.render('addvoters.ejs',{Name,Studentpassword,voterslogindbs: docs})

    } catch (error) {
        // 📝Audit: Voter edit error
        await auditdb.create({
          action: 'edit-voter-error',
          user: req.body.sername,
          description: `Error editing voter: ${error.message}`
        });

        res.status(500).send("Error Editing voter");
    }
        }
        
    } else {
        // Audit: Mismatched passwords
    await auditdb.create({
      action: 'edit-voter-failed',
      user: req.body.sername || 'Unknown',
      description: 'Passwords did not match during edit'
    });
        res.status(500).send("Password do not match");
    }
  })
    

  //EC updating voters
app.post('/ECeditvoter',urlencodedParser,async(req,res)=>{
  const Studentpassword = 'Campus@2024'
  const Name = req.body.SRCECName   
  const password = req.body.password
    const Confirmpassword = req.body.Confirmpassword
    console.log("password is " + password + " Confirmpassword is " + Confirmpassword)
    const hashpassword =await bcrypt1.hash(password, 10)
    if (password === Confirmpassword) {
        if (password.length <= 6 || !/[a-zA-Z]/.test(password)) {
     // Audit: Weak password attempt
      await auditdb.create({
        action: 'edit-voter-failed',
        user: req.body.username,
        description: 'Password too weak during edit'
      });
             const docs =await voterslogindb.find()
             res.render('ECaddvoters.ejs',{username,Studentpassword,voterslogindbs: docs,error: "Password must be more than 6 characters and include at least one letter."}) 
        } else {
            try {

     const results = await voterslogindb.findByIdAndUpdate(req.body.id,{
        Name: req.body.Name, 
        Enrollment : req.body.Enrollment, 
        Graduation : req.body.Graduation, 
        username : req.body.votersusername})
     console.log(results)
     // Audit: Successful voter edit
        await auditdb.create({
          action: 'edit-voter-success',
          user: Name,
          description: 'Voter record updated'
        });
        const docs =await voterslogindb.find()
    res.render('ECaddvoters.ejs',{Name,Studentpassword,voterslogindbs: docs})

    } catch (error) {
        // 📝Audit: Voter edit error
        await auditdb.create({
          action: 'edit-voter-error',
          user: Name,
          description: `Error editing voter: ${error.message}`
        });

        res.status(500).send("Error Editing voter");
    }
        }
        
    } else {
        // Audit: Mismatched passwords
    await auditdb.create({
      action: 'edit-voter-failed',
      user: req.body.sername || 'Unknown',
      description: 'Passwords did not match during edit'
    });
        res.status(500).send("Password do not match");
    }
  })
 




  //deleting voters
  app.post('/deletevoter',urlencodedParser, async(req,res,next) => {
    const Studentpassword = 'Campus@2024'
    const username = 'Admin'
    try {
        const result = await voterslogindb.findByIdAndDelete(req.body.id)
        if(!result){
            console.log("no data")
        // Audit log: No voter found to delete
      await auditdb.create({
        action: 'delete-voter-failed',
        user: req.body.id,
        description: 'Attempted to delete a voter that does not exist'
      });
        }else {
      console.log("Voter deleted", result);
      // Audit log: Voter deleted successfully
      await auditdb.create({
        action: 'delete-voter-success',
        user: result.username,
        description: `Voter '${result.Name}' deleted successfully`
      });
    } 

        //fetching data to addvoters
        const docs = await voterslogindb.find()
        res.render('addvoters.ejs', {username,Studentpassword,voterslogindbs : docs})
    } catch (error) {
        console.log("Unable to delete voter")
     // Audit log: Error occurred during deletion
    await auditdb.create({
      action: 'delete-voter-error',
      user: req.body.id || 'Unknown',
      description: `Deletion failed: ${error.message}`
    });
        
    }
  })

  //ECdeleting voters
  app.post('/ECdeletevoter',urlencodedParser, async(req,res,next) => {
    const Studentpassword = 'Campus@2024'
    const Name = req.body.SRCECName
    try {
        const result = await voterslogindb.findByIdAndDelete(req.body.id)
        if(!result){
            console.log("no data")
        // Audit log: No voter found to delete
      await auditdb.create({
        action: 'delete-voter-failed ' + req.body.id,
        user: Name,
        description: 'Attempted to delete a voter that does not exist'
      });
        }else {
      console.log("Voter deleted", result);
      // Audit log: Voter deleted successfully
      await auditdb.create({
        action: 'delete-voter-success '+ result.username,
        user: Name,
        description: `Voter '${result.Name}' deleted successfully`
      });
    }

    

        //fetching data to addvoters
        const docs = await voterslogindb.find()
        res.render('ECaddvoters.ejs', {Name,Studentpassword,voterslogindbs : docs})
    } catch (error) {
        console.log("Unable to delete voter")
     // Audit log: Error occurred during deletion
    await auditdb.create({
      action: 'delete-voter-error',
      user: req.body.id || 'Unknown',
      description: `Deletion failed: ${error.message}`
    });
        
    }
  })



  
  
  //voters authentication
app.post('/voterslogin', urlencodedParser, async (req, res) => {
    try {
        const user1 = await voterslogindb.findOne({ username: req.body.votersusername });
        const ismatch1 = user1 ? await bcrypt.compare(req.body.voterspassword, user1.password) : false;
        const datenow = new Date();
        const graduationDate = new Date(user1.Graduation + "-01");
        const Name = user1?.Name;
        const Id = user1?._id;
        const username = 'Admin';

        if (ismatch1) {
            if (graduationDate >= datenow) {
                if (user1.Oldstudent === false) {
                    // Audit for first-time login
                    await auditdb.create({
                        action: 'voter-login-initial',
                        user: user1.username,
                        description: 'Redirected to create password'
                    });

                    return res.render('createpassword.ejs', { name: Name, id: Id });
                } else {
                    // Audit for returning voter login
                    await auditdb.create({
                        action: 'voter-login-success',
                        user: user1.username,
                        description: 'Voter successfully logged in'
                    });
                    console.log("correct details");

                    // ✅ Get current time
                    const now = new Date();

                    // ✅ Find all elections
                    const allElections = await scheduletimedb.find();

                    // ✅ Filter only active elections
                    const activeElections = allElections.filter(election => {
                        const start = new Date(`${election.Startdate}T${election.Starttime}`);
                        const end = new Date(`${election.Enddate}T${election.Endtime}`);
                        return now >= start && now <= end;
                    });
                    console.log(Name)
                    // ✅ If no active elections, render page with message
                    if (activeElections.length === 0) {
                        return res.render("voterspage.ejs", {
                            message: "⚠️ No active election at this time.",
                            scheduletimedbs: [],
                            registersectiondbs: await registersectiondb.find(),
                            candidatedbs: await candidatedb.find(),
                            votersId: Id,
                            votersname: Name
                        });
                    }

                    // ✅ If active elections exist, fetch sections & candidates
                    const registersectiondbs = await registersectiondb.find();
                    const candidatedbs = await candidatedb.find();

                    // Render voterspage with active elections
                    res.render('voterspage.ejs', {
                        votersId: Id,
                        votersname: Name,
                        scheduletimedbs: activeElections,
                        registersectiondbs,
                        candidatedbs,
                        message: "✅ Welcome! You can now cast your vote."
                    });
                }
            } else {
                // Audit for expired graduation
                await auditdb.create({
                    action: 'voter-login-expired',
                    user: user1.username,
                    description: 'Graduation date passed'
                });
                console.log(datenow);
                res.render('voterslogin.ejs', { username, error: 'Student is not allowed to vote now' });
            }
        } else {
            // Audit for wrong password
            await auditdb.create({
                action: 'voter-login-failed',
                user: req.body.votersusername,
                description: 'Incorrect password attempt'
            });
            console.log("Wrong password");
            res.render('voterslogin.ejs', { username, error: 'Incorrect Details' });
        }
    } catch (error) {
        // Audit for system error or missing user
        await auditdb.create({
            action: 'voter-login-error',
            user: req.body.votersusername || 'Unknown',
            description: 'Error during login process'
        });
        console.log("Error during login", error);
        res.render('voterslogin.ejs', { error: 'Please enter login details' });
    }
});






 //create password
 app.post("/createpassword",urlencodedParser,async (req, res) => {
    const status = true
    const createpassword = req.body.createpassword
    const Confirmpassword = req.body.Confirmpassword
    console.log("createpassword is " + createpassword + " Confirmpassword is " + Confirmpassword)
    const hashpassword = await bcrypt.hash(createpassword, 10)
    if (createpassword === Confirmpassword) {
        if (createpassword.length <= 6 || !/[a-zA-Z]/.test(createpassword)) {
             res.render('createpassword.ejs',{error: "Password must be more than 6 characters and include at least one letter."}) 
        } else {
            try {

     const results = await voterslogindb.findByIdAndUpdate(req.body.id,{ password:hashpassword,Oldstudent:status})
     console.log()
     console.log(results)
    res.render('voterslogin.ejs')
    } catch (error) {
        res.status(500).send("Error Editing voter");
    }
        }
        
    } else {
        res.status(500).send("Password do not match");
    }
});

//Routing audit
app.get('/audit',async(req,res)=>{
    const docs = await auditdb.find();
    res.render('audit.ejs',{auditdbs:docs})
})

 //search for audit
  app.get('/searchaudit', async (req, res) => {
 const query = req.query.search; 
  try {
    const results = await auditdb.find({
      $or: [
        { user: { $regex: query, $options: 'i' } },
        { action: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    });
    res.render('audit.ejs', { auditdbs: results });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).send("Internal Server Error during search");
  }
});





//   adding section
app.post('/registersection',urlencodedParser,async(req,res)=>{
  const username = 'Admin'  
  try {
        const data3 = {
            section:req.body.Section
        }
        await registersectiondb.insertMany([data3])
        console.log(data3)
         // Audit entry
        await auditdb.create({
            action: 'Position-added',
            user: 'Admin', // Or replace with dynamic user if available
            description: `Section '${req.body.Section}' was added`
        });
        const docs = await registersectiondb.find()
        res.render('registersection.ejs',{username,registersectiondbs:docs})
    } catch (error) {
        console.log('Error in section add')
    }
})

//  EC adding section
app.post('/ECregistersections',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name  
  try {
        const data3 = {
            section:req.body.Section
        }
        await registersectiondb.insertMany([data3])
        console.log(data3)
         // Audit entry
        await auditdb.create({
            action: 'Position-added',
            user: Name, // Or replace with dynamic user if available
            description: `Section '${req.body.Section}' was added`
        });
        const docs = await registersectiondb.find()
        res.render('ECregistersection.ejs',{Name,registersectiondbs:docs})
    } catch (error) {
        console.log('Error in section add')
    }
})


// edit section
app.post("/editsection",urlencodedParser,async (req, res) => {
  const username = 'Admin'  
  const { Section, id } = req.body; 
    try {
        // Audit entry
        await auditdb.create({
            action: 'Position-edited',
            user: 'Admin', // Replace with logged-in admin if available
            description: `Section with ID ${id} was updated to '${Section}'`
        });
        await registersectiondb.findByIdAndUpdate(id, { section: Section });
        const docs = await registersectiondb.find()
        res.render('registersection.ejs',{username,registersectiondbs:docs})
    } catch (err) {
        res.status(500).send("Error updating section");
    }
});

// EC edit section
app.post("/ECeditsection",urlencodedParser,async (req, res) => {
  const Name = req.body.Name  
  const { Section, id } = req.body; 
    try {
        // Audit entry
        await auditdb.create({
            action: 'Position-edited',
            user: Name, // Replace with logged-in admin if available
            description: `Section with ID ${id} was updated to '${Section}'`
        });
        await registersectiondb.findByIdAndUpdate(id, { section: Section });
        const docs = await registersectiondb.find()
        res.render('ECregistersection.ejs',{Name,registersectiondbs:docs})
    } catch (err) {
        res.status(500).send("Error updating section");
    }
});



//remove section
app.post("/removesection",urlencodedParser,async(req,res)=>{
  const username = 'Admin'  
  try{
        await registersectiondb.findByIdAndDelete(req.body.Section)
        //  Audit entry
        await auditdb.create({
            action: 'Postion-deleted',
            user: 'Admin', // Replace with dynamic admin user if available
            description: `Section with ID ${req.body.Section} was deleted`
        });
        const docs= await registersectiondb.find()
        res.render('registersection.ejs',{username,registersectiondbs:docs})
    }catch(err){
        res.status(500).send("Error deleting section");
    }
})

//remove section
app.post("/ECremovesection",urlencodedParser,async(req,res)=>{
  const Name = req.body.Name  
  try{
        await registersectiondb.findByIdAndDelete(req.body.Section)
        //  Audit entry
        await auditdb.create({
            action: 'Postion-deleted',
            user: Name, // Replace with dynamic admin user if available
            description: `Section with ID ${req.body.Section} was deleted`
        });
        const docs= await registersectiondb.find()
        res.render('ECregistersection.ejs',{Name,registersectiondbs:docs})
    }catch(err){
        res.status(500).send("Error deleting section");
    }
})





// adding Election
app.post('/scheduletime',urlencodedParser,async(req,res)=>{
  const username = 'Admin'  
  const status = false
    const data={
        Name: req.body.Name,
        CandidatesId: Array.isArray(req.body.Candidates)
        ? req.body.Candidates 
                  : [req.body.Candidates],
        Startdate : req.body.Startdate,
        Enddate : req.body.Enddate,
        Starttime : req.body.Starttime,
        Endtime: req.body.Endtime,
        publish: status
    }

    await scheduletimedb.insertMany([data])
    console.log(data)
     // Audit entry
    await auditdb.create({
        action: 'Election-added',
        user: 'Admin', // Replace with session user if available
        description: `Election '${req.body.Name}' was scheduled from ${req.body.Startdate} to ${req.body.Enddate}`
    });
    const docs=await scheduletimedb.find()
    const candidatedbs = await candidatedb.find(); 
    res.render('scheduletime.ejs',{username,scheduletimedbs:docs,candidatedbs})
})

// adding Election
app.post('/ECscheduletimes',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name  
  const status = false
    const data={
        Name: req.body.ElectionName,
        CandidatesId: Array.isArray(req.body.Candidates)
        ? req.body.Candidates 
                  : [req.body.Candidates],
        Startdate : req.body.Startdate,
        Enddate : req.body.Enddate,
        Starttime : req.body.Starttime,
        Endtime: req.body.Endtime,
        publish: status
    }

    await scheduletimedb.insertMany([data])
    console.log(data)
     // Audit entry
    await auditdb.create({
        action: 'Election-added',
        user: Name, // Replace with session user if available
        description: `Election '${req.body.Name}' was scheduled from ${req.body.Startdate} to ${req.body.Enddate}`
    });
    const docs=await scheduletimedb.find()
    const candidatedbs = await candidatedb.find(); 
    res.render('ECscheduletime.ejs',{Name,scheduletimedbs:docs,candidatedbs})
})



//removing Election
app.post('/removeschedule',urlencodedParser,async(req,res)=>{
  const username = 'Admin'  
  try {
        const results=await scheduletimedb.findByIdAndDelete(req.body.id)
        console.log(results)
        // Audit entry
        await auditdb.create({
            action: 'Election-deleted',
            user: 'Admin', // Replace with dynamic session user if available
            description: `Election schedule '${results?.Name}' (ID: ${req.body.id}) was deleted`
        });
        const docs=await scheduletimedb.find()
        const candidatedbs = await candidatedb.find();
    res.render('scheduletime.ejs',{username,scheduletimedbs:docs,candidatedbs}) 
    } catch (error) {
        res.status(500).send("Error deleting schedule");
    }
})

//EC removing Election
app.post('/ECremoveschedule',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name  
  try {
        const results=await scheduletimedb.findByIdAndDelete(req.body.id)
        console.log(results)
        // Audit entry
        await auditdb.create({
            action: 'Election-deleted',
            user: Name, // Replace with dynamic session user if available
            description: `Election schedule '${results?.Name}' (ID: ${req.body.id}) was deleted`
        });
        const docs=await scheduletimedb.find()
        const candidatedbs = await candidatedb.find();
    res.render('ECscheduletime.ejs',{Name,scheduletimedbs:docs,candidatedbs}) 
    } catch (error) {
        res.status(500).send("Error deleting schedule");
    }
})

//updating Election
app.post('/editschedule',urlencodedParser,async(req,res)=>{
  const username = 'Admin'  
  try {

     const results = await scheduletimedb.findByIdAndUpdate(req.body.id,{Name: req.body.Name, Startdate : req.body.Startdate, Enddate : req.body.Enddate, Starttime : req.body.Starttime, Endtime:req.body.Endtime})
     console.log(results)
     //  Audit log entry
        await auditdb.create({
            action: 'Election-edited',
            user: 'Admin', // Replace with req.session.user if you track session
            description: `Schedule '${req.body.Name}' (ID: ${req.body.id}) was updated.`
        });
        const docs=await scheduletimedb.find()
        const candidatedbs = await candidatedb.find();
    res.render('scheduletime.ejs',{username,scheduletimedbs:docs,candidatedbs}) 
    } catch (error) {
        res.status(500).send("Error Editing schedule");
    }
})

//updating Election
app.post('/ECeditschedule',urlencodedParser,async(req,res)=>{
  const Name = req.body.Name  
  try {

     const results = await scheduletimedb.findByIdAndUpdate(req.body.id,{Name: req.body.Name, Startdate : req.body.Startdate, Enddate : req.body.Enddate, Starttime : req.body.Starttime, Endtime:req.body.Endtime})
     console.log(results)
     //  Audit log entry
        await auditdb.create({
            action: 'Election-edited',
            user: Name, // Replace with req.session.user if you track session
            description: `Schedule '${req.body.Name}' (ID: ${req.body.id}) was updated.`
        });
        const docs=await scheduletimedb.find()
        const candidatedbs = await candidatedb.find();
    res.render('ECscheduletime.ejs',{Name,scheduletimedbs:docs,candidatedbs}) 
    } catch (error) {
        res.status(500).send("Error Editing schedule");
    }
})








//add candidates
app.post('/addcandidates',upload.single("image"), async(req,res)=>{
  const username = 'Admin'  
  const vote = 0
    const data={
        Name: req.body.Candidatename,
        Image:  `/uploads/${req.file.filename}`,
        Section: req.body.section,
        Votes: vote
    }
    await candidatedb.insertMany([data])
    console.log(data)
    //  Audit log entry
    await auditdb.create({
        action: 'candidate-added',
        user: 'Admin', // Replace with dynamic session user if available
        description: `Candidate '${data.Name}' added under section '${data.Section}'.`
    });
    const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('candidate.ejs', { username,candidatedbs, registersectiondbs });
})

//EC add candidates
app.post('/ECaddcandidates',upload.single("image"), async(req,res)=>{
  const Name = req.body.Name  
  const vote = 0
    const data={
        Name: req.body.Candidatename,
        Image:  `/uploads/${req.file.filename}`,
        Section: req.body.section,
        Votes: vote
    }
    await candidatedb.insertMany([data])
    console.log(data)
    //  Audit log entry
    await auditdb.create({
        action: 'candidate-added',
        user: Name, // Replace with dynamic session user if available
        description: `Candidate '${data.Name}' added under section '${data.Section}'.`
    });
    const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('ECaddcandidate.ejs', { Name,candidatedbs, registersectiondbs });
})

//deleting candidates
  app.post('/deletecandidate', urlencodedParser,async(req, res, next) => {
    const username = 'Admin'
    try {
        const result= await candidatedb.findByIdAndDelete(req.body.candidateId)
        if(!result){
            console.log("no data")
        }
        console.log("User deleted:", result);
         // Audit log entry
            await auditdb.create({
                action: 'candidate-deleted',
                user: 'Admin', // Replace with session username if available
                description: `Candidate '${result.Name}' (ID: ${result._id}) was deleted from section '${result.Section}'.`
            });

        //fetching data to adminusers
        const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('candidate.ejs', { username,candidatedbs, registersectiondbs });
    } catch (error) {
        console.log("Unable to delect")
    }
  });


  //EC deleting candidates
  app.post('/ECdeletecandidate', urlencodedParser,async(req, res, next) => {
    const Name = req.body.Name
    try {
        const result= await candidatedb.findByIdAndDelete(req.body.candidateId)
        if(!result){
            console.log("no data")
        }
        console.log("User deleted:", result);
         // Audit log entry
            await auditdb.create({
                action: 'candidate-deleted',
                user: Name, // Replace with session username if available
                description: `Candidate '${result.Name}' (ID: ${result._id}) was deleted from section '${result.Section}'.`
            });

        //fetching data to adminusers
        const candidatedbs = await candidatedb.find(); 
    const registersectiondbs = await registersectiondb.find();
    res.render('ECaddcandidate.ejs', { Name,candidatedbs, registersectiondbs });
    } catch (error) {
        console.log("Unable to delect")
    }
  });

  //search candidates
    app.get('/searchcandidates', async (req, res) => {
  const username = 'Admin'
      const query = req.query.query;
  try {
     const registersectiondbs = await registersectiondb.find();
     const candidatedbs = await candidatedb.find({
      $or: [
        { Name: { $regex: query, $options: 'i' } },
      ]
    });
    res.render('candidate.ejs', { username,candidatedbs, registersectiondbs });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).send("Internal Server Error during search");
  }
});

//EC search candidates
    app.get('/ECsearchcandidates', async (req, res) => {
      const Name = req.query.Name
      const query = req.query.query;
  try {
     const registersectiondbs = await registersectiondb.find();
     const candidatedbs = await candidatedb.find({
      $or: [
        { Name: { $regex: query, $options: 'i' } },
      ]
    });
    res.render('ECaddcandidate.ejs', { Name,candidatedbs, registersectiondbs });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).send("Internal Server Error during search");
  }
});

//edit candidates
app.post("/editcandidate", upload.single('Image'), async (req, res) => {
    const username = 'Admin';
    const { id, Name, Section } = req.body;
    const imageFile = req.file;

    try {
        // Get existing candidate
        const candidate = await candidatedb.findById(id);
        if (!candidate) return res.status(404).send("Candidate not found");

        // Prepare update fields
        const updateFields = {
            Name,
            Section
        };

        if (imageFile) {
            updateFields.Image = `/uploads/${imageFile.filename}`; // path relative to public
        }

        // Audit log
        await auditdb.create({
            action: 'Candidate-edited',
            user: username,
            description: `Candidate '${candidate.Name}' updated to '${Name}', position '${Section}'`
        });

        // Update in DB
        await candidatedb.findByIdAndUpdate(id, updateFields);

        // Get updated list of candidates
        const allCandidates = await candidatedb.find();
        const allSections = await registersectiondb.find();
        res.render('candidate.ejs', { username, candidatedbs: allCandidates, registersectiondbs: allSections });

    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating candidate");
    }
});


//EC edit candidates
app.post("/ECeditcandidate", upload.single('Image'), async (req, res) => {
  const Name = req.body.Name  
  const { id, CanName, Section } = req.body;
    const imageFile = req.file;

    try {
        // Get existing candidate
        const candidate = await candidatedb.findById(id);
        if (!candidate) return res.status(404).send("Candidate not found");
        console.log(CanName)
        // Prepare update fields
        const updateFields = {
            Name:CanName,
            Section
        };

        if (imageFile) {
            updateFields.Image = `/uploads/${imageFile.filename}`; // path relative to public
        }

        // Audit log
        await auditdb.create({
            action: 'Candidate-edited',
            user: Name,
            description: `Candidate '${candidate.Name}' updated to '${CanName}', position '${Section}'`
        });

        // Update in DB
        await candidatedb.findByIdAndUpdate(id, updateFields);

        // Get updated list of candidates
        const allCandidates = await candidatedb.find();
        const allSections = await registersectiondb.find();
        res.render('ECaddcandidate.ejs', { Name, candidatedbs: allCandidates, registersectiondbs: allSections });

    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating candidate");
    }
});


//voterspage
app.post('/voterspage', urlencodedParser,async (req, res) => {
  try {
    // ✅ Get current time
    const votersId = req.body.votersId;
    const votersname = req.body.votersname;
    console.log(votersId)
                    const now = new Date();

                    // ✅ Find all elections
                    const allElections = await scheduletimedb.find();

                    // ✅ Filter only active elections
                    const activeElections = allElections.filter(election => {
                        const start = new Date(
                          `${election.Startdate}T${election.Starttime}`);
                        const end = new Date(`${election.Enddate}T${election.Endtime}`);
                        return now >= start && now <= end;
                    });
                    console.log(votersname)
                    // ✅ If no active elections, render page with message
                    if (activeElections.length === 0) {
                        return res.render("voterspage.ejs", {
                            message: "⚠️ No active election at this time.",
                            scheduletimedbs: [],
                            registersectiondbs: await registersectiondb.find(),
                            candidatedbs: await candidatedb.find(),
                            votersId,
                            votersname
                        });
                    }

                    // ✅ If active elections exist, fetch sections & candidates
                    const registersectiondbs = await registersectiondb.find();
                    const candidatedbs = await candidatedb.find();

                    // Render voterspage with active elections
                    res.render('voterspage.ejs', {
                       votersId,
                        votersname,
                        scheduletimedbs: activeElections,
                        registersectiondbs,
                        candidatedbs,
                        message: "✅ Welcome! You can now cast your vote."
                    });
                
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});



// Handle voting form submission
app.post("/vote", urlencodedParser, async (req, res) => {
  try {
    let voterId = req.body.voterId;
    let votersname = req.body.votersname;
    const formData = req.body;
    const now = new Date();

    if (Array.isArray(voterId)) voterId = voterId[0];
    if (Array.isArray(votersname)) votersname = votersname[0];

    // ✅ Find all active elections
    const allElections = await scheduletimedb.find();
    const activeElections = allElections.filter(election => {
      const start = new Date(`${election.Startdate}T${election.Starttime}`);
      const end = new Date(`${election.Enddate}T${election.Endtime}`);
      return now >= start && now <= end;
    });

    if (activeElections.length === 0) {
      return res.render("voterspage.ejs", {
        message: "⚠️ No active election at this time.",
        scheduletimedbs: [],
        registersectiondbs: await registersectiondb.find(),
        candidatedbs: await candidatedb.find(),
        votersId: voterId,
        votersname
      });
    }

    // ✅ Extract all votes from form
    let allVotes = [];
    for (let key in formData) {
      if (key.startsWith("vote_")) {
        allVotes.push({
          electionId: key.split("_")[2],
          candidateId: formData[key]
        });
      }
    }

    // 🔍 Assume all votes belong to the *same election*
    const electionId = allVotes[0].electionId;

    // ✅ Check ONCE if voter has already voted in this election
    const alreadyVoted = await votesdb.findOne({
      VotersId: voterId,
      ElectionId: electionId,
    });

    if (alreadyVoted) {
      return res.render("voterspage.ejs", {
        message: `⚠️ You have already voted in election ${electionId}.`,
        scheduletimedbs: activeElections,
        registersectiondbs: await registersectiondb.find(),
        candidatedbs: await candidatedb.find(),
        votersId: voterId,
        votersname
      });
    }

    // ✅ Record the full ballot (all sections in one doc)
    await votesdb.create({
      ElectionId: electionId,
      VotersId: voterId,
      VotersName: votersname,
      Selections: allVotes,   // <-- store all section votes together
      Timestamp: now,
    });

    // ✅ Increment candidate votes for each section
    for (let vote of allVotes) {
      await candidatedb.findByIdAndUpdate(vote.candidateId, {
        $inc: { Votes: 1 }
      });
    }

    res.render("voterspage.ejs", {
      message: "✅ Your vote has been recorded successfully!",
      scheduletimedbs: activeElections,
      registersectiondbs: await registersectiondb.find(),
      candidatedbs: await candidatedb.find(),
      votersId: voterId,
      votersname
    });

  } catch (error) {
    console.error("Error while voting:", error);
    res.status(500).send("Internal Server Error");
  }
});








//logout route
app.post("/logout", (req, res) => {
  if (req.session) {
    req.session.destroy(err => {
      if (err) {
        console.error("Error destroying session:", err);
        return res.status(500).send("Logout failed");
      }
      res.redirect("/");  // or wherever your login page is
    });
  } else {
    res.redirect("/");  // No session, just redirect
  }
});


// Route to publish results
app.post('/resultspublish', urlencodedParser, async (req, res) => {
  try {
      const scheduleid = req.body.scheduleid; // Get the ID from hidden input
      await scheduletimedb.findByIdAndUpdate(scheduleid, { publish: true });
      console.log(`Schedule ${scheduleid} published.`);
      res.redirect('/results'); // Redirect to a results page or dashboard
  } catch (err) {
      console.error(err);
      res.status(500).send('Error publishing results.');
  }
});

// EC to publish results
app.post('/ECresultspublish', urlencodedParser, async (req, res) => {
  try {
      const scheduleid = req.body.scheduleid; // Get the ID from hidden input
      await scheduletimedb.findByIdAndUpdate(scheduleid, { publish: true });
      console.log(`Schedule ${scheduleid} published.`);
      res.redirect('/ECresults'); // Redirect to a results page or dashboard
  } catch (err) {
      console.error(err);
      res.status(500).send('Error publishing results.');
  }
});

// Route to unpublish results
app.post('/resultsunpublish', urlencodedParser,async (req, res) => {
  try {
    const Name = req.body.Name
      const scheduleId = req.body.scheduleId; // Get the ID from hidden input
      await scheduletimedb.findByIdAndUpdate(scheduleId, { publish: false });
      console.log(`Schedule ${scheduleId} unpublished.`);
      res.redirect('/results',{Name}); 
  } catch (err) {
      console.error(err);
      res.status(500).send('Error unpublishing results.');
  }
});

// |EC to unpublish results
app.post('/ECresultsunpublish', urlencodedParser,async (req, res) => {
  try {
      const scheduleId = req.body.scheduleId; // Get the ID from hidden input
      await scheduletimedb.findByIdAndUpdate(scheduleId, { publish: false });
      console.log(`Schedule ${scheduleId} unpublished.`);
      res.redirect('/ECresults',{Name}); 
  } catch (err) {
      console.error(err);
      res.status(500).send('Error unpublishing results.');
  }
});


//voters result page
app.post('/votersresults', urlencodedParser,async (req, res) => {
  try {
    const votersId = req.body.votersId;
    const votersname = req.body.votersname;
    const scheduletimedbs = await scheduletimedb.find();
    const registersectiondbs = await registersectiondb.find();
    const candidatedbs = await candidatedb.find();

    // Add a status field
    const schedulesWithStatus = scheduletimedbs.map(schedule => {
      return {
        ...schedule.toObject(),
        status: schedule.publish ? 'Published' : 'Not Published'
      };
    });

    res.render('votersresults.ejs', {
      scheduletimedbs: schedulesWithStatus,
      registersectiondbs,
      candidatedbs,
      votersId,
      votersname  
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading voters results.");
  }
});


app.post('/addcomment',urlencodedParser, async (req, res) => {
  try {
    const { votersname,votersId, comment } = req.body;

    const newComment = new CommentDB({ votersname, comment });
    await newComment.save();

    const comments = await CommentDB.find().sort({ datePosted: -1 });
    // Map comments to include voter name
    const commentsWithNames = await Promise.all(comments.map(async (c) => {
      const voter = await voterslogindb.findOne({ id: c.voterId });
      return {
        ...c._doc,
        voterName: voter ? voter.Name : 'Anonymous'
      };
    }));

    res.render('voterscomment.ejs', { comments: commentsWithNames,votersname,votersId});
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});






app.listen(3000)

console.log('we are live')
