import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
import { UpdateTestimonialDto } from './dto/update-testimonial.dto';

@Injectable()
export class TestimonialsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.testimonial.findMany();
  }

  findOne(id: number) {
    return this.prisma.testimonial.findUnique({
      where: { id },
    });
  }

  create(createTestimonialDto: CreateTestimonialDto) {
    return this.prisma.testimonial.create({
      data: createTestimonialDto,
    });
  }

  update(id: number, updateTestimonialDto: UpdateTestimonialDto) {
    return this.prisma.testimonial.update({
      where: { id },
      data: updateTestimonialDto,
    });
  }

  delete(id: number) {
    return this.prisma.testimonial.delete({
      where: { id },
    });
  }
}
