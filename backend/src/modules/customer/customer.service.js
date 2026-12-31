const Product=require('../shared/product.model');exports.getCatalog=(query={})=>Product.find({isActive:true,status:'approved',...query}).populate('category','name slug').sort({createdAt:-1});
