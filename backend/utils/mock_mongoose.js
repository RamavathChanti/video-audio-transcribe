const fs = require('fs');
const path = require('path');

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, '../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper to read JSON file
function readData(modelName) {
  const filePath = path.join(DATA_DIR, `${modelName.toLowerCase()}s.json`);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    return [];
  }
}

// Helper to write JSON file
function writeData(modelName, data) {
  const filePath = path.join(DATA_DIR, `${modelName.toLowerCase()}s.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// Query helper for chaining sort
class MockQuery {
  constructor(data) {
    this.data = data;
  }
  
  sort(options) {
    if (options && options.createdAt) {
      const order = options.createdAt; // -1 for desc, 1 for asc
      this.data.sort((a, b) => {
        const da = new Date(a.createdAt || 0);
        const db = new Date(b.createdAt || 0);
        return order === -1 ? db - da : da - db;
      });
    }
    return this;
  }
  
  then(onFulfilled, onRejected) {
    return Promise.resolve(this.data).then(onFulfilled, onRejected);
  }
}

function createModel(modelName) {
  function Model(fields) {
    if (!(this instanceof Model)) {
      return new Model(fields);
    }
    Object.assign(this, fields);
    if (!this._id) {
      this._id = Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    }
  }

  Model.prototype.save = async function() {
    const allData = readData(modelName);
    
    // Update timestamps
    const now = new Date().toISOString();
    if (!this.createdAt) {
      this.createdAt = now;
    }
    this.updatedAt = now;

    // Find index if already exists (for updates)
    const index = allData.findIndex(item => item._id === this._id);
    
    const plainObj = { ...this };
    if (index !== -1) {
      allData[index] = plainObj;
    } else {
      allData.push(plainObj);
    }
    
    writeData(modelName, allData);
    return this;
  };

  // Static methods
  Model.find = function(query = {}, projection = {}) {
    let allData = readData(modelName);
    
    // Filter based on query
    const keys = Object.keys(query);
    if (keys.length > 0) {
      allData = allData.filter(item => {
        return keys.every(key => {
          return String(item[key]) === String(query[key]);
        });
      });
    }

    // Projection mapping
    if (Object.keys(projection).length > 0) {
      allData = allData.map(item => {
        const projected = {};
        Object.keys(projection).forEach(pKey => {
          if (projection[pKey] === 1) {
            projected[pKey] = item[pKey];
          }
        });
        if (projection._id !== 0) {
          projected._id = item._id;
        }
        return projected;
      });
    }

    return new MockQuery(allData);
  };

  Model.findOne = async function(query = {}) {
    const allData = readData(modelName);
    const keys = Object.keys(query);
    
    const found = allData.find(item => {
      return keys.every(key => String(item[key]) === String(query[key]));
    });

    return found ? new Model(found) : null;
  };

  Model.findById = async function(id) {
    return Model.findOne({ _id: id });
  };

  return Model;
}

const mockMongoose = {
  Schema: function(definition, options) {
    return { definition, options };
  },
  model: function(name, schema) {
    return createModel(name);
  },
  connect: async function(uri) {
    console.log("Mock connection to database successful.");
    return true;
  }
};

mockMongoose.Schema.Types = {
  ObjectId: 'ObjectId'
};

module.exports = mockMongoose;
