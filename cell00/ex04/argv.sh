#!/bin/bash
count=0

while [ "$#" -gt 0 ] && [ "$count" -lt 3 ]
do
	echo "$1"
	shift
	count=$((count + 1))
done
