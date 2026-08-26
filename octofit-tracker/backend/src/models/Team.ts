import mongoose, { InferSchemaType } from 'mongoose';

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true },
);

export type Team = InferSchemaType<typeof teamSchema>;
export default mongoose.models.Team || mongoose.model('Team', teamSchema);