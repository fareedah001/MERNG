const User = require('../../models/User');
const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');
const {UserInputError} = require('apollo-server');
const {validateRegisterInput} = require('../../utils/validators');
const {SECRET_KEY}= require('../../config');

module.exports = {
    Mutation:{
       async register (_, {registerInput:{username, password, confirmPassword, email}}){
            // TO DO validate user data
            const {errors, valid} = validateRegisterInput(username, password, confirmPassword, email);
            if(!valid){
                throw new UserInputError('Bad input',{errors});
            }
            // TODO make sure user dont already exist
            const user = await User.findOne({username});
            if(user){
            throw new UserInputError('Username already exist',{
                errors:{
                    username:'This username is taken'
                }
            });
            }
            // hash the pasword before storing in database and create an aauth token
password = await  bcrypt.hash(password, 12);
const newUser = new User ({
    email,
    username,
    password, 
    createdAt: new Date().toISOString()
});
const res = await newUser.save();
const token = jwt.sign({
    id: res.id,
    email: res.email,
    username: res.username
}, SECRET_KEY, {expiresIn:'1h'});
return {
    ...res._doc,
    id:res._id,
    token
}
        }
    }
};