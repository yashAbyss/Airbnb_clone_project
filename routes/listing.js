 const express = require("express");
 const router = express.Router();
 const wrapAsync = require("../utils/wrapAsync.js");
 const Listing = require("../models/listing.js");
const { isloggedIn, isOwner,validateListing } = require("../middleware.js");


const listingsController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });


router
.route("/")
.get(wrapAsync(listingsController.index))
.post(
    isloggedIn,
    validateListing,
    wrapAsync(listingsController.createListing)
);
// .post(upload.single('listing[image]'),(req,res)=>{
//     res.send(req.file)
// });


 //////////New route /////
router.get("/new",isloggedIn,listingsController.renderNewForm );

router
.route("/:id")
.get( wrapAsync(listingsController.showListing))
.put(
    isloggedIn,
    isOwner,
    validateListing,
    wrapAsync(listingsController.updateListing)
)
.delete(
        isloggedIn,
        isOwner,
         wrapAsync(listingsController.DestroyListing));


///////////////Edit route//// 
router.get("/:id/edit",
    isloggedIn,
    isOwner,
     wrapAsync(listingsController.renderEditForm)
    );


 

   module.exports = router;