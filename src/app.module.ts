import { Module } from '@nestjs/common';
import { ProfilesModule } from './profiles/profiles.module';
import { PrismaModule } from './prisma/prisma.module';
import { TestimonialsModule } from './testimonials/testimonials.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [ProfilesModule, PrismaModule, TestimonialsModule, UsersModule],
})
export class AppModule {}
