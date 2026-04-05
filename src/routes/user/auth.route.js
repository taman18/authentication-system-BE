const express = require("express");
const {
  signUpController,
  logInController,
  regenerateRefreshAndAccessTokenController,
} = require("../../controllers/users/auth.controller");
const validate = require("../../middlewares/validate.middleware");
const { registerSchema, loginSchema, RefreshTokenSchema } = require("../../validations/auth.validation");
const authRouter = express.Router();

/**
 * @swagger
 * /auth/signup-user:
 *   post:
 *     summary: Create a new user
 *     description: Registers a new user with username, email, and password
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - email
 *               - password
 *             properties:
 *               userName:
 *                 type: string
 *                 example: JohnDoe
 *               email:
 *                 type: string
 *                 example: johndoe@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: New user created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 64f1c2a9b1234567890abcde
 *                     userName:
 *                       type: string
 *                       example: JohnDoe
 *                     email:
 *                       type: string
 *                       example: johndoe@gmail.com
 *       400:
 *         description: Bad Request (Validation error or user already exists)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Email already exists
 *                 errorCode:
 *                   type: string
 *                   example: USER_EXIST
 *       500:
 *         description: Internal Server Error
 */
authRouter.post("/signup-user",validate(registerSchema), signUpController);

/**
 * @swagger
 * /auth/login-user:
 *   post:
 *     summary: Login user
 *     description: Authenticate user using email and password
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: User logged in successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User logged in successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 64f1c2a9b1234567890abcde
 *                     userName:
 *                       type: string
 *                       example: JohnDoe
 *                     email:
 *                       type: string
 *                       example: johndoe@gmail.com
 *                     token:
 *                       type: string
 *                       example: jwt_token_here
 *       400:
 *         description: Bad Request (Invalid input or incorrect credentials)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Incorrect password
 *                 errorCode:
 *                   type: string
 *                   example: INCORRECT_CREDS
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User not registered, Signup first
 *                 errorCode:
 *                   type: string
 *                   example: USER_NOT_FOUND
 *       500:
 *         description: Internal Server Error
 */
authRouter.post("/login-user",validate(loginSchema), logInController);

/**
 * @swagger
 * /auth/update-tokens:
 *   post:
 *     summary: Regenerate access and refresh tokens
 *     description: >
 *       Validates the provided refresh token and issues a new access token
 *       and refresh token.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       200:
 *         description: Tokens regenerated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Access and Refresh token updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                     refreshToken:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Bad request — refresh token is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Refresh token is required
 *       401:
 *         description: Unauthorized — invalid or expired refresh token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired refresh token
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Something went wrong
 */
authRouter.post('/update-tokens',validate(RefreshTokenSchema), regenerateRefreshAndAccessTokenController);

module.exports = authRouter;
