import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as mongooseSchema } from "mongoose";
import { profile } from "./profile.schema";

@Schema()
export class Employee extends Document {
    @Prop()
    name: string;

    @Prop({ type: mongooseSchema.Types.ObjectId, ref: 'profile' })
    profile: profile;
}
export const EmployeeSchema = SchemaFactory.createForClass(Employee);