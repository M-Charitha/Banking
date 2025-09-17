import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

export interface Account {

  accountNumber: string;

  branchName: string;

  balance: number;

  type: string;

}

export interface Customer {

  customerId: number;

  fullName: string;

  email: string;

  phone: string;

  lastLogin: string;

  crn: string;

  accounts: Account[];

}

@Injectable({

  providedIn: 'root'

})

export class CustomerService {

  private baseUrl = 'https://localhost:7195/api/Customer';

  constructor(private http: HttpClient) {}

  getCustomer(customerId: number): Observable<Customer> {

    return this.http.get<Customer>(`${this.baseUrl}/${customerId}/dashboard`);

  }

}
 