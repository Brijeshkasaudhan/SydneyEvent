const mongoose = require('mongoose');
const EventSchema = new mongoose.Schema({
  title: { type: String, required: true }, [cite: 10]
  dateTime: { type: Date, required: true }, [cite: 13]
  venueName: { type: String }, [cite: 14]
  city: { type: String, default: 'Sydney' }, [cite: 15]
  description: { type: String }, [cite: 17]
  imageURL: { type: String }, [cite: 19]
  sourceWebsite: { type: String }, [cite: 21]
  originalURL: { type: String, unique: true }, [cite: 22]
  status: { 
    type: String, 
    enum: ['new', 'updated', 'inactive', 'imported'], 
    default: 'new' 
  }, [cite: 64, 65, 66, 67, 68]
  lastScrapedAt: { type: Date, default: Date.now }, [cite: 23]
  importedAt: { type: Date }, [cite: 62]
  importedBy: { type: String } [cite: 62]
});
module.exports = mongoose.model('Event', EventSchema);