import mongoose from "mongoose";

const BlogItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, lowercase: true },
    image: { type: String, required: true },

    description: { type: String, required: true, trim: true },
    longDescription: { type: String, default: "" },

    readTime: { type: Number, default: 1 },
    date: { type: Date, default: Date.now },

    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    metaKeywords: { type: [String], default: [] },

    author: { type: String, default: "Cybrom Team" },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    excerpt: {
      type: String,
      maxlength: 250,
      default: "",
    },
    showOn:{
      homepage:{
        type:Boolean,
        default:false
      },
      programs:{
        type:[String],
        default:[]
      },
      subprograms:{
        type:[String],
        default:[]
      },
      types:{
        type:[String],
        default:[]
      }
    },
    displayOrder:{
      type:Number,
      default:999
    }
  },
  { timestamps: true },
);

const CategorySchema = new mongoose.Schema(
  {
    categoryName: { type: String, required: true, trim: true },
    slug: { type: String, required: true, lowercase: true, unique: true },
    categoryImage: { type: String, default: "" },
    type: {
      type: String,
      enum: ["carousel", "category"],
      default: "category",
      required: true,
    },
    blogs: { type: [BlogItemSchema], default: [] },

    seoTitle: { type: String, default: "" },
    longDescription: { type: Object, default: {} },
    seoKeywords: { type: [String], default: [] },
  },
  { timestamps: true },
);

export default mongoose.models.Category ||
  mongoose.model("Category", CategorySchema);
