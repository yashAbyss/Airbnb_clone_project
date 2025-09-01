const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isloggedIn, isReviewAuthor} = require("../middleware.js");

const reviewsController = require("../controllers/reviews.js");

 // /////////reviews route//////////////
 router.post(
     "/",
     isloggedIn,
     validateReview,
     wrapAsync(reviewsController.createReview));
 
 ////////delete reviews route////
 router.delete("/:reviewId",
        isloggedIn,
        isReviewAuthor,
    wrapAsync(reviewsController.destroyReview));
 
 module.exports = router;