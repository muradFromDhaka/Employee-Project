import { Component } from '@angular/core';
import { Award, Shareholder } from 'src/app/models/model';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
companyName = 'Tech Innovators Ltd.';
  location = 'Dhanmondi, Dhaka, Bangladesh';
  established = '2010';
  mission = 'Empowering businesses with cutting-edge technology and innovation.';
  vision = 'To become Bangladesh’s most trusted global tech solutions provider.';
  currentYear = new Date().getFullYear();

  // ✅ Shareholders Section
  shareholders: Shareholder[] = [
    { name: 'Alice Rahman', position: 'CEO', photo: 'https://i.insider.com/5d2f876fb44ce746713e62ee?width=600&format=jpeg&auto=webp' },
    { name: 'Bob Karim', position: 'CTO', photo: 'https://www.shutterstock.com/image-photo/happy-confident-mature-45-years-600nw-2426323943.jpg' },
    { name: 'Charlie Hasan', position: 'CFO', photo: 'https://img.freepik.com/premium-photo/leadership-business-man-boss-corporate-director-working-with-vision-success-motivation-company-office-portrait-senior-executive-ceo-happy-professional-entrepreneur-smile-manager_590464-83809.jpg?semt=ais_hybrid&w=740&q=80'  },
    { name: 'Diana Akter', position: 'COO', photo:'https://i2.wp.com/www.steverrobbins.com/wp-content/uploads/ceo-woman-Depositphotos_12497994_xl-2015-800w.jpg?fit=800%2C533&ssl=1'}
  ];

  // ✅ Awards Section
  awards: Award[] = [
    { title: 'Best Tech Startup', year: 2015, description: 'Recognized for innovation and excellence in technology.' },
    { title: 'National ICT Award', year: 2018, description: 'Awarded by the Ministry of ICT, Bangladesh.' },
    { title: 'Top Employer 2022', year: 2022, description: 'Recognized for outstanding workplace culture.' }
  ];

  // ✅ Company Stats
  companyStats = {
    employees: 250,
    projectsCompleted: 120,
    globalClients: 35,
    satisfactionRate: '98%'
  };

  // ✅ Contact Info
  contact = {
    email: 'info@techinnovators.com',
    phone: '+880 1234 567890',
    website: 'www.techinnovators.com'
  };
}
