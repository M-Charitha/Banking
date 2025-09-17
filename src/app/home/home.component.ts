import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { CustomerService, Customer } from '../customer.service';

@Component({

  selector: 'app-home',

  templateUrl: './home.component.html',

  styleUrls: ['./home.component.css']

})

export class HomeComponent implements OnInit {

  customer: Customer | null = null;

  constructor(

    private route: ActivatedRoute,

    private customerService: CustomerService

  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('customerId'));

    console.log('CustomerId from route:', id);

    if (id) {

      this.customerService.getCustomer(id).subscribe({

        next: (data) => {

          console.log('Customer data received:', data);

          this.customer = data;

        },

        error: (err) => {

          console.error('Error fetching customer:', err);

        }

      });

    } else {

      console.error('❌ No customerId found in route.');

    }

  }

}
 