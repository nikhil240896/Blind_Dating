const mongoose = require('mongoose');

const networkSchema = new mongoose.Schema({
    funNightOut: {
        type: Boolean,
        required: true
    },
    networking: {
        type: Boolean,
        required: true
    },
    industry: {
        type: String,
        required: function() { return this.networking; } // Required only if networking is selected
    },
    designation: {
        type: String,
        required: function() { return this.networking; }
    },
    yearsOfExperience: {
        type: Number,
        required: function() { return this.networking; }
    },
    interestedInSameIndustry: {
        type: Boolean,
        required: function() { return this.networking; }
    },
    linkedinProfile: {
        type: String,
        required: function() { return this.networking; }
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

const networkingInterest= mongoose.model("Network", networkSchema);
module.exports =  { networkingInterest };