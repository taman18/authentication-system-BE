const express = require("express");
const { getAllUsersController } = require("../../controllers/admin/users.controller");

const adminRouter = express.Router();

/**
 * @swagger
 *  /admin/all-users:
 *   get:
 *     summary: Get all users except admin
 *     description: Fetch all registered users except users with admin role. This endpoint is accessible only to admin users.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Users fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 6603e8c2b7f2a9c1d1234567
 *                       userName:
 *                         type: string
 *                         example: Tamanjeet
 *                       email:
 *                         type: string
 *                         example: taman@gmail.com
 *                       role:
 *                         type: string
 *                         example: user
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2026-03-26T08:30:00.000Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2026-03-26T08:30:00.000Z
 *       401:
 *         description: Unauthorized - Token missing or invalid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Unauthorized
 *       403:
 *         description: Forbidden - Admin access only
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Access denied. Admin only.
 *       500:
 *         description: Internal server error
 */
adminRouter.get('/all-users', getAllUsersController)

module.exports = adminRouter;
