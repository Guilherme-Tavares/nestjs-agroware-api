import { Controller, Get, Post, Render, Body, Res, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // @Get()
  // getHello(): string {
  //   return this.appService.getHello();
  // }

  // Home
  @Get()
  @Render('../views/home.ejs')
  getHome(@Query('success') success?: string): object {
    return {
      message: success == 'true' ? 'Message successfully sent!' : undefined
    };
  }

  // About
  @Get('/about')
  @Render('../views/about.ejs')
  getAbout(): object {
    return {};
  }

  // Contact
  @Get('/contact')
  @Render('../views/contact.ejs')
  getContact(): object {
    return {};
  }

  @Post('/contact')
  postContact(@Body() body: any, @Res() res): void {
    console.log('Message received:', body);

    res.redirect('/?success=true');
  }
}
